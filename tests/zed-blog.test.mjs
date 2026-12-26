import test from 'node:test';
import assert from 'node:assert/strict';
import {articles,featuredIds,categories,filterArticles,relatedArticles} from '../zed-journal/blog-data.js';
test('Blog archive covers all categories and has unique chronological posts',()=>{
 assert.equal(new Set(articles.map(a=>a.id)).size,articles.length);
 assert.ok(articles.length>=10);
 assert.deepEqual(articles.map(a=>a.date),articles.map(a=>a.date).sort().reverse());
 assert.equal(featuredIds.length,3);
 assert.ok(featuredIds.every(id=>articles.some(a=>a.id===id)));
 assert.ok(categories.every(c=>filterArticles(c).length>0));
});
test('Category and search combine and notes exclude essays',()=>{
 assert.ok(filterArticles('Data engineering','snowflake').some(a=>a.id==='snowflake-extraction'));
 assert.equal(filterArticles('AI agents','snowflake').length,0);
 assert.ok(filterArticles('All posts','',true).every(a=>a.type!=='Essay'));
 assert.equal(filterArticles('Featured').length,3);
});
test('Related articles exclude selected post and prioritize its topic',()=>{
 const a=articles[0],r=relatedArticles(a);
 assert.equal(r.length,3);
 assert.ok(r.every(b=>b.id!==a.id));
 assert.equal(r[0].topic,a.topic);
});
test('Text-only essay provides rich prose sections and is discoverable',()=>{
 const essay=articles.find(a=>a.id==='value-of-boring-software');
 assert.equal(essay.textOnly,true);
 assert.equal(essay.sections.length,6);
 const types=essay.sections.flatMap(([,blocks])=>blocks.map(block=>block.type));
 for(const type of ['p','quote','ul','ol','h3'])assert.ok(types.includes(type));
 assert.equal(filterArticles('Developer tools','boring software')[0].id,essay.id);
});
