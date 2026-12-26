import test from 'node:test';
import assert from 'node:assert/strict';
import {recoveryTrace,batchModel,cacheModel} from '../zed-journal/models.js';
test('Workspace: Recovery resumes from checkpoint or restarts',()=>{
 assert.equal(recoveryTrace(true,2).executions,4);
 assert.equal(recoveryTrace(false,2).executions,6);
 assert.equal(recoveryTrace(false,3).repeated,3);
 assert.equal(recoveryTrace(true,2).events.at(-1).label,'Publish completed');
});
test('Workspace: Batch size trades requests for memory',()=>{
 const small=batchModel(50000,1000),large=batchModel(50000,10000);
 assert.equal(small.requests,50);
 assert.equal(large.requests,5);
 assert.ok(small.ms>large.ms);
 assert.ok(small.memory<large.memory);
});
test('Workspace: Cache reuse starts after initial call',()=>{
 assert.equal(cacheModel(8000,1000,1).reused,0);
 assert.equal(cacheModel(8000,1000,5).reused,32000);
 assert.equal(cacheModel(0,1000,5).ratio,0);
});
