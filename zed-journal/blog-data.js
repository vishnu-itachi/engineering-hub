import {articles as existing} from '../assets/content.js';

const additional=[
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
