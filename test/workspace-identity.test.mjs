import {test} from 'node:test';
import assert from 'node:assert/strict';
import {registeredOnce} from '../src/workspace-identity.mjs';
const a={id:'a',defaultEnvironmentId:'new',path:'/stale'};
function accepted(rows,resolve=id=>id==='new'?'/project':undefined) {
  return registeredOnce({get:()=>({list:()=>rows,environments:{mainDirectory:resolve}})},'/project','a');
}
test('live v2 and v3 authorization ignores stale path and fails closed on removal',()=>{
  assert.equal(accepted([{id:'a',path:'/project'}]),true);
  assert.equal(accepted([a]),true);
  for(const resolve of [()=>'/moved',()=>{throw Error('gone')},()=>undefined]){
    assert.equal(accepted([{...a,path:'/project'}],resolve),false);
  }
});
test('ambiguous ID or directory never authorizes a member action',()=>{
  for(const rows of [[a,a],[a,{id:'b',path:'/project'}],[a,{id:'a',path:'/other'}],[{id:'b',path:'/project'}],[]]){
    assert.equal(accepted(rows),false);
  }
});
