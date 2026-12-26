import {projects,bookmarks} from '../assets/content.js';
import {articles,featuredIds,categories,filterArticles,relatedArticles} from './blog-data.js';
import {recoveryTrace,batchModel,cacheModel} from './models.js';
const app=document.querySelector('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date=s=>new Date(s+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const links=articles.map(a=>[a.id,a.title]);
const demos={
 'durable-agent-workflows':'recovery',
 'snowflake-extraction':'batch',
 'prompt-caching':'cache'
};
const fmt=n=>Math.round(n).toLocaleString('en-IN');
let generation=0;
const title=(label,heading,desc)=>'<header class="page-heading"><div class="kicker">'+label+'</div><h1>'+heading+'</h1><p>'+desc+'</p></header>';
const articleRow=a=>'<a class="story-row" href="#/post/'+a.id+'"><time>'+date(a.date)+'</time><div><h3>'+esc(a.title)+'</h3><p>'+esc(a.summary)+'</p><span class="story-meta">'+a.topic+' <span>·</span> '+'Example note'+(demos[a.id]?' <span class="play-label">◉ interactive</span>':'')+'</span></div><span class="arrow" aria-hidden="true">↗</span></a>';
const experiments=[
 ['recovery','runtime.ts','Durable execution','Interrupt the worker and resume.'],
 ['batch','extract.ts','Data pipelines','Change the size of each batch.'],
 ['cache','context.ts','Prompt caching','Explore reuse across requests.']
];
const codeLines={
 recovery:['// A recoverable worker','const steps = [','  "plan", "fetch",','  "compute", "publish"','];','','for (const step of steps) {','  if (await state.has(step))','    continue;','','  const result = await run(step);','  await state.save(step, result);','}'],
 batch:['// Extract data in batches','const rows = 50_000;','const batch = 1_000;','','async function* extract() {','  for (let i = 0; i < rows;','       i += batch) {','    yield await fetchRows({','      offset: i,','      limit: batch','    });','  }','}'],
 cache:['// Keep the common prefix stable','const prefix = instructions;','','for (const query of queries) {','  await model.generate({','    messages: [','      { role: "system",','        content: prefix },','      { role: "user",','        content: query }','    ]','  });','}']
};
function code(kind){return codeLines[kind].map((line,i)=>'<div class="code-line"><span aria-hidden="true">'+(i+1)+'</span><code>'+esc(line).replace(/(\/\/.*$)|(&quot;.*?&quot;)|\b(const|await|for|if|continue|async|function|yield|let)\b/g,(m,a,b,c)=>'<b class="'+(a?'comment':b?'string':'keyword')+'">'+m+'</b>')+'</code></div>').join('');}
function showcase(){
 return '<section class="showcase" aria-label="Interactive engineering playground"><div class="window-top"><div class="window-dots" aria-hidden="true"><i></i><i></i><i></i></div><span class="window-title">experiments / workspace</span><a href="#/tools">Open tools ↗</a></div><div class="window-tabs" aria-label="Choose an experiment">'+experiments.map(([id,file],i)=>'<button data-experiment="'+id+'" class="'+(i===0?'selected':'')+'" aria-pressed="'+(i===0)+'"><span class="file-icon">TS</span> '+file+'</button>').join('')+'</div><div class="window-body"><div class="source-pane"><div class="pane-label">Illustrative source <span>TypeScript</span></div><div id="code-lines">'+code('recovery')+'</div></div><div class="live-pane" id="example-pane">'+lab('recovery',true)+'</div></div><div class="window-footer"><span>⑂ main</span><span><i></i> Browser-local simulation</span><span>UTF-8</span></div></section>';
}
function home(){
 return '<section class="zed-hero"><div class="hero-inner"><div class="hero-profile"><span class="presence"></span> Vishnu Uppada <span class="slash">/</span> Software engineer</div><h1>Software, systems,<br>and everything in between.</h1><p>A personal space for technical notes, experiments and the tools I build along the way.</p><div class="hero-actions"><a class="primary-link" href="#/writing">Explore writing <span>↗</span></a><a class="outline-link" href="#/projects">View projects <span>›</span></a></div><div class="hero-detail">Data engineering <span>·</span> AI agents <span>·</span> Developer tools</div></div></section><div class="showcase-intro"><div><h2>From idea to execution.</h2><p>Explore a few concepts as working examples.</p></div><a href="#/post/durable-agent-workflows">Read about durable workflows ↗</a></div>'+showcase()+'<div class="quick-links"><a href="#/writing"><span class="quick-icon">≡</span><h3>Writing</h3><p>Engineering lessons, explained with examples.</p></a><a href="#/projects"><span class="quick-icon">⌘</span><h3>Projects</h3><p>Things I build and ideas I’m testing.</p></a><a href="#/tools"><span class="quick-icon">{ }</span><h3>Tools</h3><p>Small utilities that run in your browser.</p></a></div><section class="section"><div class="section-head"><h2>Recent writing</h2><a href="#/writing">All writing ↗</a></div>'+articles.slice(0,4).map(articleRow).join('')+'</section><section class="section"><div class="section-head"><h2>Projects</h2><a href="#/projects">All projects ↗</a></div><div class="project-grid">'+projects.map(projectCard).join('')+'</div></section><section class="section"><div class="section-head"><h2>Utilities</h2><a href="#/tools">All tools ↗</a></div><div class="tool-grid">'+toolCards()+'</div></section>';
}
function lab(kind,compact=false){
 const top=(name,desc)=>'<div class="lab-head"><div><span class="lab-name">'+name+'</span><p>'+desc+'</p></div><span class="lab-tag">LIVE</span></div>';
 if(kind==='recovery')return '<div class="lab recovery" data-demo="recovery">'+top('Recovery simulator','A worker interrupted mid-execution')+'<div class="diagram" aria-label="Four stage workflow">'+['Plan','Fetch','Compute','Publish'].map((n,i)=>'<div class="step-wrap"><div class="step" data-step="'+i+'"><span class="step-symbol">'+['⌘','↓','ƒ','↑'][i]+'</span><span>'+n+'</span></div>'+(i<3?'<span class="connector">›</span>':'')+'</div>').join('')+'</div><div class="lab-controls"><label class="toggle"><input type="checkbox" checked data-checkpoint> Checkpoints</label><label>Fail at <select data-fail><option value="1">Fetch</option><option value="2" selected>Compute</option><option value="3">Publish</option></select></label></div><div class="lab-actions"><button class="run" data-run>▶ Run simulation</button><span class="lab-status" aria-live="polite">Ready</span></div><div class="trace" aria-live="polite">The simulator will interrupt and recover the worker.</div>'+(!compact?'<div class="lab-foot">Completed step results are saved when checkpoints are enabled.</div>':'')+'</div>';
 if(kind==='batch')return '<div class="lab" data-demo="batch">'+top('Batch size playground','A model of 50,000 rows with fixed request overhead')+'<label class="slider-label">Rows per request <output data-batch-label>1000</output></label><input aria-label="Rows per request" data-batch type="range" min="100" max="10000" step="100" value="1000"><div class="bars" data-batch-bars></div><div class="stat-grid"><div><small>Requests</small><strong data-requests></strong></div><div><small>Time estimate</small><strong data-ms></strong></div><div><small>Batch memory</small><strong data-memory></strong></div></div><div class="lab-foot">Illustrative model: 24 ms overhead per request, 0.08 ms per row, 2 KB per row.</div></div>';
 if(kind==='cache')return '<div class="lab" data-demo="cache">'+top('Prompt prefix simulator','Adjust the stable context and number of requests')+'<label class="slider-label">Stable tokens <output data-stable-label></output></label><input aria-label="Stable tokens" data-stable type="range" min="0" max="12000" step="500" value="8000"><label class="slider-label">Requests <output data-calls-label></output></label><input aria-label="Requests" data-calls type="range" min="1" max="20" value="5"><div class="cache-bar"><div data-cached></div></div><div class="cache-legend"><span>● Reused tokens</span><span>● Uncached tokens</span></div><div class="stat-grid"><div><small>Total tokens</small><strong data-total></strong></div><div><small>Potential reuse</small><strong data-ratio></strong></div></div><div class="lab-foot">Assumes 1,000 dynamic tokens per request and perfect reuse of the stable prefix after the first call.</div></div>';
 if(kind==='json')return '<div class="lab" data-demo="json">'+top('JSON formatter','Stays in your browser')+'<label for="json-src" class="slider-label">JSON input</label><textarea id="json-src" rows="7" spellcheck="false">{"workflow":"agent-runner","status":"ready","steps":["plan","fetch","compute"]}</textarea><div class="lab-actions"><button class="run" data-format>Format JSON</button><button class="secondary" data-minify>Minify</button><button class="secondary" data-copy>Copy</button></div><div class="trace" aria-live="polite">Ready</div></div>';
}
const tools=[['recovery','Recovery simulator','Try restarting a worker with and without checkpoints.','↻'],['batch','Batch size playground','Explore request overhead and memory trade-offs.','▥'],['cache','Prompt cache calculator','Inspect how a stable prefix affects potential reuse.','▰'],['json','JSON formatter','Validate, format and minify structured data locally.','{}']];
const toolCards=()=>tools.map(([id,name,desc,sym])=>'<a class="tool-card" href="#/tool/'+id+'"><span class="tool-symbol">'+sym+'</span><div><h3>'+name+'</h3><p>'+desc+'</p></div><span class="arrow">↗</span></a>').join('');
const projectCard=p=>'<a class="project-card" href="#/project/'+p.id+'"><div class="project-art '+p.id+'"><div class="project-window">'+(p.id==='agentstash'?'<span>artifacts/</span><i>report.html</i><i>diagram.svg</i><i>notes.md</i>':'<span>runtime / jobs</span><i>✓ checkpoint</i><i>↻ resume</i><i>✓ complete</i>')+'</div></div><div class="project-copy"><h3>'+p.title+'</h3><p>'+p.summary+'</p><span>'+p.status+' ↗</span></div></a>';
const extra={
 recovery:['Try it twice, first with checkpoints enabled and then disabled. Notice how a failed computation can force the earlier Plan and Fetch steps to execute again.','A checkpoint only records what the runtime knows completed. If a tool writes to an external service before its result is persisted, you still need an idempotency key or reconciliation before retrying.'],
 batch:['Drag the slider to see the number of requests fall as the batch size grows. A bigger batch reduces fixed overhead, but increases the memory required for each request.','This model assumes serial requests and a constant cost per row. Real systems have network limits, compression, throughput, concurrency and connector-specific behavior. Benchmark before choosing a production batch size.'],
 cache:['Move the sliders and notice the share of reused tokens grow when the common prefix is longer or repeated more often.','Actual caching depends on the provider, model, minimum prefix length and expiration policy. This example measures theoretical token reuse, not pricing or guaranteed savings.']
};
const cardArt={
 'durable-agent-workflows':'<div class="art-flow"><span>plan</span><i>→</i><span>fetch</span><i>→</i><span class="art-active">compute</span><i>→</i><span>publish</span></div><div class="art-checkpoint"><span>↳ state.json</span><span>✓ saved</span></div>',
 'snowflake-extraction':'<div class="art-data"><div class="art-grid">'+Array.from({length:24},(_,i)=>'<i class="'+(i%6===0?'high':'')+'"></i>').join('')+'</div><span class="art-arrow">→</span><div class="art-files"><span>▤ part-01</span><span>▤ part-02</span><span>▤ part-03</span></div></div><div class="art-foot">warehouse <span>→</span> object storage</div>',
 'prompt-caching':'<div class="art-cache"><div><span>prefix</span><span>request 01</span></div><div><span>cached</span><span>request 02</span></div><div><span>cached</span><span>request 03</span></div></div><div class="art-foot">stable context <span>+</span> dynamic input</div>'
};
const badgeAvatar=()=>'<span class="blog-avatar" aria-label="Vishnu Uppada">VU</span>';
function featuredCard(a,i){return '<a class="featured-card" href="#/post/'+a.id+'"><div class="cover cover-'+i+'" aria-hidden="true"><div class="cover-inner"><span class="cover-label">'+['WORKFLOW / STATE','DATA / TRANSFER','MODEL / CONTEXT'][i]+'</span>'+cardArt[a.id]+'</div></div><div class="featured-content"><h2>'+esc(a.title)+'</h2><p>'+esc(a.summary)+'</p><div class="featured-meta"><span>'+badgeAvatar()+' Vishnu Uppada</span><time>'+date(a.date)+'</time></div></div></a>';}
function archiveRow(a){return '<a class="archive-row" href="#/post/'+a.id+'"><div><span class="archive-title">'+esc(a.title)+'</span>'+badgeAvatar()+'</div><span class="archive-meta"><span>'+esc(a.topic)+'</span><time>'+date(a.date)+'</time></span></a>';}
function blog(notes=false){const heading=notes?'Notes & discoveries':'From the notebook';const featured=featuredIds.map(id=>articles.find(a=>a.id===id));return '<div class="blog-index"><section class="blog-banner"><h1>'+heading+'</h1><p>'+ (notes?'Short observations on the things I’m learning.':'Writing about engineering, data systems and building software.')+'</p></section>'+(!notes?'<section class="featured-grid" aria-label="Featured articles">'+featured.map(featuredCard).join('')+'</section>':'')+'<section class="archive-layout"><aside class="category-rail"><h2>Categories</h2><div class="category-list">'+categories.map((cat,i)=>'<button class="category-btn '+(i===0?'selected':'')+'" aria-pressed="'+(i===0)+'" data-category="'+esc(cat)+'">'+esc(cat)+'</button>').join('')+'</div></aside><div class="archive-main"><div class="archive-toolbar"><h2>All posts</h2><label class="blog-search"><span aria-hidden="true">⌕</span><input id="filter" aria-label="Search articles" placeholder="Find a post…"></label></div><div id="stories" aria-live="polite"></div><p class="archive-count"></p></div></section></div>';}
const snippets={
 'durable-agent-workflows':{lang:'typescript',text:'const key = runId + ":" + step.id;\nconst saved = await state.get(key);\nif (saved) return saved;\n\nconst result = await execute(step, key);\nawait state.put(key, result);'},
 'snowflake-extraction':{lang:'sql',text:"COPY INTO @export_stage/events/\nFROM (SELECT * FROM events WHERE event_date = '2026-12-01')\nFILE_FORMAT = (TYPE = PARQUET);"},
 'prompt-caching':{lang:'json',text:'{\n  "messages": [\n    {"role": "system", "content": "Stable instructions"},\n    {"role": "user", "content": "Dynamic request"}\n  ]\n}'},
 'incremental-data':{lang:'sql',text:'SELECT * FROM source_events\nWHERE updated_at >= :last_cursor - INTERVAL \'1 day\'\nORDER BY updated_at, event_id;'}
};
function snippet(a){const c=snippets[a.id];return c?'<div class="blog-code"><div><span>'+c.lang+'</span><button data-copy-code>Copy code</button></div><pre><code>'+esc(c.text)+'</code></pre></div>':'';}
function inlineText(text){return esc(text).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');}
function bodyBlocks(body){
 if(typeof body==='string')return '<p>'+inlineText(body)+'</p>';
 return body.map(block=>{
  if(block.type==='ul'||block.type==='ol')return '<'+block.type+'>'+block.items.map(item=>'<li>'+inlineText(item)+'</li>').join('')+'</'+block.type+'>';
  if(block.type==='quote')return '<blockquote>'+inlineText(block.text)+'</blockquote>';
  if(block.type==='h3')return '<h3>'+inlineText(block.text)+'</h3>';
  return '<p>'+inlineText(block.text)+'</p>';
 }).join('');
}
function readingMinutes(a){
 const words=a.sections.flatMap(([heading,body])=>[heading,...(typeof body==='string'?[body]:body.flatMap(b=>b.items||[b.text]))]).join(' ').trim().split(/\s+/).length;
 return Math.max(1,Math.ceil(words/220));
}
function post(a){
 const kind=demos[a.id],related=relatedArticles(a);
 return '<div class="blog-post'+(a.textOnly?' text-only-post':'')+'"><header class="post-banner"><a class="post-back" href="#/writing">← All posts</a><div class="post-topic">'+esc(a.topic)+'</div><h1>'+esc(a.title)+'</h1><p>'+esc(a.summary)+'</p><div class="post-author"><span>'+badgeAvatar()+' Vishnu Uppada</span><time>'+date(a.date)+'</time>'+(a.textOnly?'<span class="reading-time">'+readingMinutes(a)+' min read</span>':'')+'</div></header><div class="post-layout"><article class="article post-body">'+a.sections.map(([h,p],i)=>'<section id="part-'+i+'"><h2>'+esc(h)+' <a class="heading-anchor" href="#/post/'+a.id+'" data-jump="part-'+i+'" aria-label="Jump to '+esc(h)+'">#</a></h2>'+bodyBlocks(p)+(i===0?snippet(a):'')+(i===1&&kind?'<div id="experiment" class="article-lab"><h3>Try it yourself</h3><p>'+extra[kind][0]+'</p>'+lab(kind)+'<p class="callout">'+extra[kind][1]+'</p></div>':'')+'</section>').join('')+'<div class="post-disclaimer">'+(a.textOnly?'Original sample essay for the portfolio demo.':'Example article for the portfolio demo. Code and models are illustrative.')+'</div></article><aside class="post-outline"><p>On this page</p><div>'+a.sections.map(([h],i)=>'<a href="#/post/'+a.id+'" data-jump="part-'+i+'">'+esc(h)+'</a>'+(i===1&&kind?'<a class="outline-sub" href="#/post/'+a.id+'" data-jump="experiment">Interactive experiment</a>':'')).join('')+'</div>'+(a.textOnly?'':'<a class="outline-tool" href="#/tools"><span>Explore the tools</span><span>↗</span></a>')+'</aside></div><section class="related-posts"><h2>Related posts</h2><p>More notes from the journal.</p>'+related.map(archiveRow).join('')+'</section></div>';
}
function render(){
 generation++;
 const [page,id]=(location.hash.replace(/^#\/?/,'')||'').split('/');
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#/'+((page==='post'||page==='blog')?'writing':page==='tool'?'tools':page==='project'?'projects':page)));
 if(!page)app.innerHTML=home();
 else if(page==='writing'||page==='blog'||page==='notes')app.innerHTML=blog(page==='notes');
 else if(page==='post'&&articles.find(a=>a.id===id))app.innerHTML=post(articles.find(a=>a.id===id));
 else if(page==='projects')app.innerHTML=title('Workbench','Projects','Experiments in making software and workflows a little more useful.')+'<div class="project-grid">'+projects.map(projectCard).join('')+'</div>';
 else if(page==='project'&&projects.find(p=>p.id===id)){const p=projects.find(p=>p.id===id);app.innerHTML=title('<a href="#/projects">← Projects</a>',p.title,p.summary)+'<div class="project-detail"><p>'+p.detail+'</p><h2>What it explores</h2><ul>'+p.features.map(f=>'<li>'+f+'</li>').join('')+'</ul>'+lab(p.id==='agent-runtime'?'recovery':'json')+'</div>';}
 else if(page==='tools')app.innerHTML=title('Playground','Tools','Small browser-native utilities and models. Everything runs locally.')+'<div class="tool-grid">'+toolCards()+'</div>';
 else if(page==='tool'&&tools.find(t=>t[0]===id)){const t=tools.find(t=>t[0]===id);app.innerHTML=title('<a href="#/tools">← Tools</a>',t[1],t[2])+'<div class="standalone">'+lab(id)+'</div>';}
 else if(page==='about')app.innerHTML=title('About','Hi, I’m Vishnu.','Software engineer, curious about systems, data infrastructure and agents.')+'<div class="about-layout"><div><h2>What I’m exploring</h2><p>Reliable agent workflows, data engineering, cloud infrastructure, and developer tools that help people work more effectively.</p><h2>Why this journal exists</h2><p>A place to document what I learn, share small tools, and make technical ideas easier to understand through interactive examples.</p><p>These are illustrative portfolio examples. The demos use mock data and do not connect to any work systems.</p></div><aside><h3>On my reading list</h3>'+bookmarks.map(b=>'<a href="'+b.url+'" target="_blank" rel="noopener">'+b.title+' ↗</a>').join('')+'</aside></div>';
 else app.innerHTML=title('404','Page not found','<a href="#/">Return to the journal.</a>');
 if(document.querySelector('#stories')){
  let selected='All posts';
  const filter=()=>{const q=document.querySelector('#filter').value;const list=filterArticles(selected,q,page==='notes');document.querySelector('#stories').innerHTML=list.map(archiveRow).join('')||'<p class="empty-posts">No matching posts. Try a different search or category.</p>';document.querySelector('.archive-toolbar h2').textContent=selected;document.querySelector('.archive-count').textContent=list.length+' '+(list.length===1?'post':'posts');app.querySelectorAll('[data-category]').forEach(btn=>{btn.classList.toggle('selected',btn.dataset.category===selected);btn.setAttribute('aria-pressed',String(btn.dataset.category===selected));});};
  app.querySelector('#filter').addEventListener('input',filter);
  app.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>{selected=btn.dataset.category;filter();}));
  filter();
 }
 app.querySelectorAll('[data-copy-code]').forEach(btn=>btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(btn.closest('.blog-code').querySelector('code').textContent);btn.textContent='Copied';}catch{btn.textContent='Select code to copy';}}));

 app.querySelectorAll('[data-jump]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.getElementById(a.dataset.jump)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}));
 app.querySelectorAll('[data-demo]').forEach(wire);
 app.querySelectorAll('[data-experiment]').forEach(btn=>btn.addEventListener('click',()=>{
  if(btn.classList.contains('selected'))return;
  generation++;
  app.querySelectorAll('[data-experiment]').forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
  const kind=btn.dataset.experiment;
  document.querySelector('#code-lines').innerHTML=code(kind);
  document.querySelector('#example-pane').innerHTML=lab(kind,true);
  wire(document.querySelector('#example-pane [data-demo]'));
 }));
 document.title=(app.querySelector('h1')?.innerText.replace(/\n/g,' ')||'Journal')+' · Vishnu Uppada';
 window.scrollTo(0,0);
}
function wire(el){
 const $=s=>el.querySelector(s), kind=el.dataset.demo;
 if(kind==='recovery'){
  $('[data-run]').onclick=async()=>{const g=generation, ck=$('[data-checkpoint]').checked,fail=Number($('[data-fail]').value),r=recoveryTrace(ck,fail),btn=$('[data-run]');btn.disabled=true; $('[data-checkpoint]').disabled=true; $('[data-fail]').disabled=true;el.querySelectorAll('.step').forEach(x=>x.className='step');$('.trace').textContent='Starting worker…';$('.lab-status').textContent='Running';
  for(const ev of r.events){if(g!==generation)return;if(ev.state==='resume'&&!ck)el.querySelectorAll('.step').forEach(x=>x.className='step');const s=$('[data-step="'+ev.step+'"]');s.className='step '+ev.state;$('.trace').textContent=ev.label;await new Promise(resolve=>setTimeout(resolve,matchMedia('(prefers-reduced-motion: reduce)').matches?30:430));}
  if(g!==generation)return;$('.lab-status').textContent='Recovered';$('.trace').textContent=r.executions+' completed executions · '+r.repeated+' earlier steps repeated';btn.disabled=false;$('[data-checkpoint]').disabled=false;$('[data-fail]').disabled=false;btn.textContent='↻ Run again';};
 }
 if(kind==='batch'){const update=()=>{const b=Number($('[data-batch]').value),m=batchModel(50000,b);$('[data-batch-label]').textContent=fmt(b);$('[data-requests]').textContent=m.requests;$('[data-ms]').textContent=(m.ms/1000).toFixed(2)+' s';$('[data-memory]').textContent=m.memory.toFixed(1)+' MB';$('[data-batch-bars]').innerHTML=Array.from({length:Math.min(50,m.requests)},()=>'<i style="height:'+Math.max(12,b/10000*66)+'px"></i>').join('');};$('[data-batch]').oninput=update;update();}
 if(kind==='cache'){const update=()=>{const s=Number($('[data-stable]').value),c=Number($('[data-calls]').value),m=cacheModel(s,1000,c);$('[data-stable-label]').textContent=fmt(s);$('[data-calls-label]').textContent=c;$('[data-cached]').style.width=m.ratio*100+'%';$('[data-total]').textContent=fmt(m.total);$('[data-ratio]').textContent=(m.ratio*100).toFixed(1)+'%';};$('[data-stable]').oninput=update;$('[data-calls]').oninput=update;update();}
 if(kind==='json'){const src=$('textarea'),status=$('.trace');const format=space=>{try{src.value=JSON.stringify(JSON.parse(src.value),null,space);status.textContent='Valid JSON · '+src.value.length+' characters';}catch(e){status.textContent='Invalid JSON: '+e.message;}};$('[data-format]').onclick=()=>format(2);$('[data-minify]').onclick=()=>format(0);$('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(src.value);status.textContent='Copied to clipboard';}catch{src.select();status.textContent='Select and copy the JSON.';}};}
}
function theme(dark){document.documentElement.classList.toggle('dark',dark);document.querySelector('#theme').textContent=dark?'☀':'◐';}
theme(localStorage.getItem('zed-journal-theme')==='dark');document.querySelector('#theme').onclick=()=>{const dark=!document.documentElement.classList.contains('dark');theme(dark);localStorage.setItem('zed-journal-theme',dark?'dark':'light');};
window.addEventListener('hashchange',render);window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('#progress').style.width=(max>0?scrollY/max*100:0)+'%';const outline=app.querySelector('.post-outline');if(outline){let current='part-0';app.querySelectorAll('.post-body section,.post-body #experiment').forEach(el=>{if(el.getBoundingClientRect().top<160)current=el.id;});outline.querySelectorAll('[data-jump]').forEach(a=>a.classList.toggle('current',a.dataset.jump===current));}},{passive:true});render();
