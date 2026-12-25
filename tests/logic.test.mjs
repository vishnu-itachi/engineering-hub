import test from 'node:test';
import assert from 'node:assert/strict';
import {formatJson,estimateTokens,parseEdges,parseCron,nextCron,advanceWorkflow,failWorkflow,resumeWorkflow} from '../assets/logic.js';
test('JSON validates, formats and minifies',()=>{assert.equal(formatJson('{"a":1}'),'{\n  "a": 1\n}');assert.equal(formatJson('{ "a": 1 }',true),'{"a":1}');assert.throws(()=>formatJson('{bad}'))});
test('token estimate reports characters and words',()=>{assert.deepEqual(estimateTokens('one two'),{chars:7,words:2,tokens:2});assert.equal(estimateTokens('').tokens,0)});
test('diagram parser handles several connections and invalid lines',()=>{assert.deepEqual(parseEdges('A -> B\nB -> C').nodes,['A','B','C']);assert.throws(()=>parseEdges('broken'))});
test('cron validates and produces UTC runs',()=>{assert.throws(()=>parseCron('60 * * * *'));assert.throws(()=>parseCron('* *'));assert.equal(nextCron('*/15 * * * *',new Date('2026-12-25T12:01:00Z'),2).map(d=>d.toISOString()).join(','),'2026-12-25T12:15:00.000Z,2026-12-25T12:30:00.000Z')});
test('cron Sundays and day/weekday OR',()=>{assert.equal(nextCron('0 0 * * 7',new Date('2026-12-25T12:01:00Z'),1)[0].toISOString(),'2026-12-27T00:00:00.000Z');assert.equal(nextCron('0 0 26 * 0',new Date('2026-12-25T12:01:00Z'),1)[0].toISOString(),'2026-12-26T00:00:00.000Z')});
test('workflow preserves checkpoint across failure then resume',()=>{let s={index:0,checkpoint:0,status:'ready'};s=advanceWorkflow(advanceWorkflow(s));assert.equal(s.checkpoint,2);s=failWorkflow(s);assert.equal(advanceWorkflow(s).index,2);s=resumeWorkflow(s);assert.equal(s.index,2);for(let i=0;i<3;i++)s=advanceWorkflow(s);assert.equal(s.status,'complete');assert.equal(s.checkpoint,5)});
