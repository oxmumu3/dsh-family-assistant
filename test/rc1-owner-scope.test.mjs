import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,access} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {Context} from '@deepseek-ai/cordis';
import {AgentRegistry} from '@deepseek-ai/dsh-agent';
import {SessionProjectionRegistry} from '@deepseek-ai/dsh-session-projection';
import {SystemPrompt} from '@deepseek-ai/dsh-system-prompt';
import {ToolRuntime} from '@deepseek-ai/dsh-tools';
import {createScope} from '@deepseek-ai/dsh-scope';
import {HostConnectionService} from '@deepseek-ai/dsh-client-connection';
import {createOwnerPromptScope} from '../src/owner-prompt-scope.mjs';
import {ownerPromptSection,OWNER_SECTION_NAME} from '../src/owner-prompt.mjs';
import * as plugin from '../index.js';

const Native=await import('@deepseek-ai/dsh-tool-registry-native').catch(()=>import('@deepseek-ai/dsh-tool-executor-native'));
const PtcMod=await import('@deepseek-ai/dsh-tool-registry-ptc').catch(()=>import('@deepseek-ai/dsh-tool-executor-ptc'));
const PersistedDataMod=await import('@deepseek-ai/dsh-session-data-persisted').catch(()=>null);
const makePtc=context=>typeof PtcMod.PtcToolRegistry==='function'?new PtcMod.PtcToolRegistry(context,{name:'run_code'}):new PtcMod.PtcExecutor(context);
const setHostRoot=(tools,root)=>typeof tools.setRoot==='function'?tools.setRoot(root):tools.setExecutor(root);
const selectHostRoot=(tools,agent)=>typeof tools.selectRoot==='function'?tools.selectRoot(agent):tools.selectExecutor(agent);
const NativeRootClass=Native.NativeToolRegistry??Native.NativeToolExecutor;

async function fixture(t,{native=true}={}){
 const ctx=new Context();t.after(()=>ctx.fiber.dispose());
 if(Array.isArray(SessionProjectionRegistry.inject)&&SessionProjectionRegistry.inject.includes('sessionData')&&PersistedDataMod){
  await ctx.plugin(PersistedDataMod.PersistedSessionDataService??PersistedDataMod.default);
 }
 await ctx.plugin(SessionProjectionRegistry);
 await ctx.plugin(SystemPrompt,{includeHarnessIdentity:false});
 await ctx.plugin(AgentRegistry);
 await ctx.plugin(ToolRuntime);
 if(native)await ctx.plugin(Native);
 let scopeHost;
 await ctx.plugin({name:'synthetic-family-scope-owner',inject:['agents','tools','systemPrompt'],apply:context=>{scopeHost=context;}});
 const agent=async id=>{
  const value={id,session:{id},status:'idle'};
  const scope=createScope(scopeHost,value);value.ctx=scope.ctx;
  const registry=value.ctx.agents;
  // 0.4 splits registration. Keep the exact detach function under the
  // agent's scope before emitting agent/created, including on setup failure.
  const unregister=typeof registry.register==='function'
   ? registry.register(value)
   : value.ctx.effect(async function*(){
     yield registry.enter(value);
     await registry.announce(value,'startup');
    },'family-owner-test.register');
  await unregister;
  assert.equal(registry.get(id),value);
  return {...scope,agent:value,unregister};
 };
 return {ctx,agent};
}

test('actual rc1 Registry scopes Family tools and full policy to Owner, then releases them',async t=>{
 const {ctx,agent}=await fixture(t);
 const directory=await mkdtemp(join(tmpdir(),'family-rc1-scopes-'));t.after(()=>rm(directory,{recursive:true,force:true}));
 new HostConnectionService(ctx,[],{isAuthenticated:()=>false,authenticateApi:()=>undefined});
 ctx.provide('llm',{listProviders:()=>[],chat:()=>assert.fail('No model calls')});
 const fiber=ctx.plugin(plugin,{storageDir:directory});await fiber;
 const owner=await agent('family_owner_synthetic'),other=await agent('unrelated_synthetic');
 await new Promise(resolve=>setImmediate(resolve));
 for(const name of ['family_assistant','family_owner_projects']){
  assert.ok(ctx.tools.get(name,owner.agent));assert.equal(ctx.tools.get(name,other.agent),undefined);assert.equal(ctx.tools.get(name),undefined);
 }
 const policy=ownerPromptSection().text;
 const assembly=await ctx.systemPrompt.assemble({agent:owner.agent,scope:owner.agent});
 assert.equal(assembly.sections.filter(row=>row.name===OWNER_SECTION_NAME).length,1);
 assert.equal(assembly.sections.find(row=>row.name===OWNER_SECTION_NAME).text,policy);
 assert.equal((await ctx.systemPrompt.assemble({agent:other.agent,scope:other.agent})).sections.some(row=>row.name===OWNER_SECTION_NAME),false);
 await owner.unregister();await new Promise(resolve=>setImmediate(resolve));
 assert.equal(ctx.agents.get(owner.agent.id),undefined);assert.equal(ctx.tools.get('family_assistant',owner.agent),undefined);
 assert.equal((await ctx.systemPrompt.assemble({scope:owner.agent})).sections.some(row=>row.name===OWNER_SECTION_NAME),false);
 await fiber.dispose();await assert.rejects(access(join(directory,'runtime.lock')),error=>error.code==='ENOENT');
 await owner.dispose();await other.dispose();
});

test('actual rc1 scoped policy revalidates assembly and retains inline policy when a complete prompt hides it',async t=>{
 const {ctx,agent}=await fixture(t);const owner=await agent('family_owner_policy');
 const policy=ownerPromptSection();const scope=createOwnerPromptScope();t.after(()=>scope.close());
 assert.equal((await scope.attach(owner.agent)).verified,true);
 const request={content:[{type:'text',text:policy.text+'\n\n合成请求'}]};
 assert.equal((await scope.prepareRequest(owner.agent.id,request)).verified,true);assert.ok(!request.content[0].text.includes(policy.text));
 const release=owner.agent.ctx.systemPrompt.section({name:'synthetic-complete',order:1,text:'合成完整提示',complete:true});
 const fallback={content:[{type:'text',text:policy.text+'\n\n合成请求'}]};
 assert.equal((await scope.prepareRequest(owner.agent.id,fallback)).applied,false);assert.ok(fallback.content[0].text.includes(policy.text));
 await release();await scope.detach(owner.agent.id);await owner.unregister();await owner.dispose();
});

// The Owner's session is an ordinary Host session: the plugin must not narrow
// its tools or replace its executor, whatever the Host default is.
async function mounted(t,ctx){
 const directory=await mkdtemp(join(tmpdir(),'family-rc1-owner-full-'));t.after(()=>rm(directory,{recursive:true,force:true}));
 new HostConnectionService(ctx,[],{isAuthenticated:()=>false,authenticateApi:()=>undefined});
 ctx.provide('llm',{listProviders:()=>[],chat:()=>assert.fail('No model calls')});
 const fiber=ctx.plugin(plugin,{storageDir:directory});await fiber;t.after(()=>fiber.dispose());
}
const synthetic=(name,count)=>({name,description:'Synthetic ordinary Host tool',parameters:{type:'object',properties:{}},output:{schema:{type:'object'},render:()=>[]},execute:()=>{count.value++;return{};}});

test('actual rc1 Owner session keeps the Host PTC executor after the plugin mounts',async t=>{
 const {ctx,agent}=await fixture(t,{native:false});
 const globalPtc=makePtc(ctx);setHostRoot(ctx.tools,globalPtc);
 await mounted(t,ctx);
 const owner=await agent('family_owner_full'),other=await agent('unrelated_full');
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(selectHostRoot(ctx.tools,owner.agent),globalPtc);assert.equal(selectHostRoot(ctx.tools,other.agent),globalPtc);
 await owner.unregister();await owner.dispose();await other.unregister();await other.dispose();
});

test('actual rc1 Owner session runs an ordinary Host tool that the removed allowlist never named',async t=>{
 const {ctx,agent}=await fixture(t);const count={value:0};
 ctx.tools.register(synthetic('ordinary_synthetic',count));
 await mounted(t,ctx);
 const owner=await agent('family_owner_ordinary');await new Promise(resolve=>setImmediate(resolve));
 const result=await ctx.tools.execute({agent:owner.agent,signal:new AbortController().signal,calls:[{type:'tool_call',id:'synthetic-ordinary',name:'ordinary_synthetic',arguments:'{}'}]});
 assert.equal(count.value,1);assert.equal(result.results[0].result.isError,false);
 assert.doesNotMatch(JSON.stringify(result.results[0].result),/本轮仅允许/);
 await owner.unregister();await owner.dispose();
});

test('actual rc1 per-agent executor chosen for an Owner session is left exactly as the Host set it',async t=>{
 const {ctx,agent}=await fixture(t);
 await mounted(t,ctx);
 const owner=await agent('family_owner_chosen');
 const prior=makePtc(owner.agent.ctx);setHostRoot(owner.agent.ctx.tools,prior);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(selectHostRoot(ctx.tools,owner.agent),prior);assert.ok(selectHostRoot(ctx.tools) instanceof NativeRootClass);
 await owner.unregister();await owner.dispose();
});
