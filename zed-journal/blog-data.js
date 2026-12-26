import {articles as existing} from '../assets/content.js';

const additional=[
 {id:'value-of-boring-software',type:'Essay',textOnly:true,title:'The value of boring software',topic:'Developer tools',date:'2026-12-26',summary:'On choosing simple systems, leaving room for uncertainty, and making software easier to maintain.',sections:[
 ['Complexity has a cost',[
  {type:'p',text:'Every engineering decision comes with a story about the future. We imagine more traffic, more users, a growing team, or a product that will eventually need features we have not built yet. Sometimes those predictions are right. Often, the reality turns out to be different.'},
  {type:'p',text:'The difficulty is that a sophisticated solution begins charging interest immediately. It needs documentation, monitoring, upgrades and people who understand how it works. The benefit, however, might only arrive months later. A small service with a clear purpose can be more valuable than an elaborate platform waiting for a problem to solve.'},
  {type:'quote',text:'The simplest system that meets the real requirements is a good starting point. Complexity should earn its place.'}
 ]],
 ['Start with the actual problem',[
  {type:'p',text:'Before deciding which technology to use, write down what a successful outcome looks like. For a background data job, that might mean processing every record eventually, surviving an interrupted worker, and producing an output that another system can consume.'},
  {type:'p',text:'Once those requirements are clear, compare solutions using their failure modes as well as their happy paths. A simple queue, a worker and a database might already meet them. A more complicated orchestration layer becomes useful when dependencies, scheduling or recovery genuinely demand it.'},
  {type:'ul',items:['What must remain true when the process fails?','How much data or work can be lost, repeated or delayed?','Who will operate this system six months from now?','What evidence would make a more complex design worthwhile?']},
  {type:'p',text:'These questions uncover the real constraints. They also give future readers the context needed to understand a decision that might otherwise look arbitrary.'}
 ]],
 ['Prefer explicit boundaries',[
  {type:'p',text:'A useful boundary is one that lets you reason about part of a system independently. An API has a contract. A job has an input and an output. A storage component has a durability guarantee. Each boundary describes which assumptions can safely be made by the code on the other side.'},
  {type:'p',text:'A boundary is also a place to observe what is happening. Record the outcome of a request, track the status of a job, and keep enough information to investigate failures. If an engineer cannot tell whether a job completed without reading the entire implementation, the design could probably be clearer.'},
  {type:'p',text:'**Clarity is an operational property.** It reduces the number of things someone needs to understand before they can safely change a system.'}
 ]],
 ['Make maintenance part of the design',[
  {type:'p',text:'A project does not end when its first successful request reaches production. Someone will need to update a dependency, migrate a database, restore a backup, or work out why a deployment behaves differently from the previous one.'},
  {type:'p',text:'Those ordinary tasks deserve some attention while the system is being built. A short runbook, predictable configuration and a reliable test suite can be more useful than an impressive architecture diagram.'},
  {type:'h3',text:'A practical maintenance checklist'},
  {type:'ol',items:['Document how to run the system from a fresh checkout.','Keep configuration separate from credentials.','Write a test for a failure that would be expensive to recover from.','Record important decisions and the conditions that might change them.','Make routine upgrades and rollbacks easy to repeat.']}
 ]],
 ['When complexity is justified',[
  {type:'p',text:'There are plenty of situations where a simple approach stops being sufficient. A data pipeline may outgrow a single machine. A workflow may need stronger recovery guarantees. A system serving several teams may require clearer isolation. These are good reasons to introduce new machinery.'},
  {type:'p',text:'The useful distinction is whether the additional machinery resolves an observed constraint. Measure the bottleneck, describe the failed assumption, and decide how the new design will improve the situation. Treat that decision as a hypothesis that can be revisited.'}
 ]],
 ['Leave the next person a clear path',[
  {type:'p',text:'Software will always change because the work it supports changes. A modest system can be a good foundation when its boundaries are clear, its tests catch the important failures and its decisions are easy to revisit.'},
  {type:'p',text:'The goal is to build systems where adding a feature, diagnosing a bug or replacing a component feels like a manageable engineering task. A design that gives people confidence to change it has lasting value, long after the novelty of its technology has faded.'}
 ]]
 ]},
 {id:'idempotent-jobs',type:'Essay',title:'Idempotency at the edge of a job',topic:'Cloud infrastructure',date:'2026-11-23',summary:'Designing retry-safe writes when delivery is at least once.',sections:[
 ['The delivery contract','A queue may deliver a message more than once. The consumer needs to distinguish a repeated delivery of the same logical operation from a genuinely new request. The message identifier alone may be insufficient if the publisher also retries.'],
 ['The operation key','Choose a stable key from the business operation, then reserve it in persistent storage with an atomic conditional write. Store the operation result and status so a later consumer can distinguish completed work from a job still in progress.'],
 ['The gap between systems','A reservation does not make an external side effect atomic. If the downstream service supports idempotency keys, forward the same key. Otherwise design a reconciliation procedure that can determine whether the operation happened before deciding to repeat it.']]},
 {id:'small-cli-design',type:'Note',title:'Designing command-line tools that compose',topic:'Developer tools',date:'2026-11-18',summary:'A few conventions that make internal utilities easier to combine.',sections:[
 ['Separate output from diagnostics','Send useful results to stdout and status or diagnostic messages to stderr. That keeps pipes and redirected files usable even when you add progress reporting or warnings.'],
 ['Make output predictable','Offer a machine-readable format, document exit codes, and avoid adding color to redirected output by default. A narrow interface makes shell scripts less fragile.'],
 ['Make errors actionable','Print the operation that failed and the relevant input. If there is a supported recovery path, explain it in one sentence. Never include credentials in the output.']]},
 {id:'incremental-data',type:'Essay',title:'A small model for incremental data loads',topic:'Data engineering',date:'2026-11-10',summary:'High-water marks, late events and merging changes safely.',sections:[
 ['Track the cursor','Record a high-water mark from a reliable source update field. Advance it only after the destination has committed successfully. Commit the cursor with the destination changes when your architecture permits it.'],
 ['Allow for late records','A timestamp cursor can miss events arriving with older timestamps. An overlapping lookback window can help when lateness is bounded. For stronger guarantees, consider a source-provided sequence or change data capture stream.'],
 ['Merge deterministically','Use a stable record key and an explicit ordering rule for competing updates. Deduplicate each batch before the merge, and track counts of inserts, updates and rejected records to make reconciliation easier.']]},
 {id:'trace-agent-runs',type:'Note',title:'Tracing a tool-using agent',topic:'AI agents',date:'2026-10-28',summary:'A practical span hierarchy for keeping model and tool latency visible.',sections:[
 ['Start with a run','Give the entire workflow a trace identifier. Within that trace, record a span for each model request, tool invocation and persistence operation. Put retries in child spans so the total latency includes each attempt.'],
 ['Keep dimensions useful','Record duration, outcome and controlled categories such as tool name or model identifier. Avoid using raw user prompts, sensitive payloads or unbounded identifiers as metric labels.'],
 ['Connect logs and traces','Include trace and span identifiers in structured logs. Then you can move from an aggregate latency issue to the specific operation that failed without searching every log manually.']]},
 {id:'local-artifact-index',type:'TIL',title:'A local index for generated artifacts',topic:'Developer tools',date:'2026-10-12',summary:'Start with metadata and full-text search for Markdown and HTML outputs.',sections:[
 ['Store the original','Keep a stable identifier and original bytes for each artifact. Extract text separately for indexing so a parser failure never destroys the source.'],
 ['Make search explainable','A full-text index with ranking is a useful first step. Include title, tags and extracted content so results can be filtered and understood. Add semantic retrieval only when your use cases require it.'],
 ['Be explicit about visibility','Generated HTML can contain scripts and external links. Isolate previews, enforce access boundaries, and treat generated files as untrusted content.']]},
 {id:'reading-system-metrics',type:'Note',title:'Reading latency distributions',topic:'Cloud infrastructure',date:'2026-09-29',summary:'Why averages alone often hide the requests that users notice.',sections:[
 ['Choose the right distribution','A mean is a useful aggregate, but it hides tails. A p95 value expresses the latency at or below which roughly ninety-five percent of observations fall. Inspect it alongside request counts and error rates.'],
 ['Compare like with like','Separate request types and workloads before comparing percentiles. A change in traffic mix can move a percentile even when no individual request path has become slower.'],
 ['Avoid averaging percentiles','Averaging per-instance or per-minute percentiles generally does not recover the global percentile. Aggregate compatible histogram buckets or use an appropriate distribution sketch instead.']]}
];
export const articles=[...existing,...additional].sort((a,b)=>b.date.localeCompare(a.date));
export const featuredIds=['durable-agent-workflows','snowflake-extraction','prompt-caching'];
export const categories=['All posts','Featured','AI agents','Data engineering','Cloud infrastructure','Developer tools'];
export function filterArticles(category='All posts',query='',notes=false){
 const q=query.trim().toLowerCase();
 return articles.filter(a=>(!notes||a.type!=='Essay')&&(category==='All posts'||(category==='Featured'?featuredIds.includes(a.id):a.topic===category))&&[a.title,a.summary,a.topic].join(' ').toLowerCase().includes(q));
}
export function relatedArticles(article,limit=3){
 return articles.filter(a=>a.id!==article.id).sort((a,b)=>Number(b.topic===article.topic)-Number(a.topic===article.topic)).slice(0,limit);
}
