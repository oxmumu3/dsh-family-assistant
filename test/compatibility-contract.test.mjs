import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateCompatibility} from '../scripts/compatibility.mjs';
const metadata=JSON.parse(readFileSync(new URL('../package.json',import.meta.url)));
for(const version of ['0.2.1-rc.4','0.2.1-rc.5','0.2.2-rc.1','0.2.2-rc.2','0.2.2-rc.3','0.2.2-rc.4','0.2.2-rc.5','0.2.3-alpha.2','0.2.3-alpha.3','0.3.0-rc.1','0.3.0-rc.2','0.3.0-rc.3','0.3.0-rc.4','0.3.0-rc.5','0.4.0-rc.1','0.4.0-rc.2'])test('validated official SDK '+version,()=>assert.equal(validateCompatibility(metadata,version),version));
test('unknown official SDK fails closed',()=>{
 assert.throws(()=>validateCompatibility(metadata,'0.2.1-rc.6'),/absent/);
 assert.throws(()=>validateCompatibility(metadata,'0.4.1-alpha.1'),/absent/);
 assert.throws(()=>validateCompatibility(metadata,'0.3.0-alpha.1'),/absent/);
});
test('drifting SDK peers fail closed',()=>{const altered=structuredClone(metadata);altered.peerDependencies['@deepseek-ai/dsh']='*';assert.throws(()=>validateCompatibility(altered,'0.2.1-rc.5'),/exactly match/);});
test('host peer missing a matrix version fails closed',()=>{const altered=structuredClone(metadata);altered.peerDependencies['@deepseek-ai/dsh']=altered.peerDependencies['@deepseek-ai/dsh'].replace(' || 0.2.2-rc.2','');assert.throws(()=>validateCompatibility(altered,'0.2.2-rc.2'),/exactly match/);});
test('SDK development pins stay single exact versions inside the matrix',()=>assert.equal(validateCompatibility(metadata,'0.2.2-rc.2'),'0.2.2-rc.2'));
test('SDK development dependency outside the matrix fails closed',()=>{const altered=structuredClone(metadata);altered.devDependencies['@deepseek-ai/dsh-tools']='0.2.2-rc.99';assert.throws(()=>validateCompatibility(altered,'0.2.2-rc.1'),/outside the tested matrix/);});
test('SDK development dependency ranges fail closed',()=>{const altered=structuredClone(metadata);altered.devDependencies['@deepseek-ai/dsh-tools']='0.2.2-rc.1 || 0.2.2-rc.2';assert.throws(()=>validateCompatibility(altered,'0.2.2-rc.1'),/one exact version/);});
