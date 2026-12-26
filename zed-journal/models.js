export function recoveryTrace(checkpoint=true, failure=2) {
 const names=['Plan','Fetch','Compute','Publish'];
 const events=[];
 for(let i=0;i<failure;i++)events.push({step:i,state:'done',label:names[i]+' completed'});
 events.push({step:failure,state:'failed',label:names[failure]+' interrupted'});
 events.push({step:checkpoint?failure:0,state:'resume',label:checkpoint?'Resume from saved checkpoint':'Restart from the beginning'});
 for(let i=checkpoint?failure:0;i<names.length;i++)events.push({step:i,state:'done',label:names[i]+' completed'});
 return {events, repeated:checkpoint?0:failure, executions:4+(checkpoint?0:failure), names};
}
export function batchModel(rows,batch,overhead=24) {
 const requests=Math.ceil(rows/batch);
 return {requests,ms:requests*overhead+rows*.08,memory:Math.min(rows,batch)*.002};
}
export function cacheModel(stable,dynamic,calls) {
 const total=(stable+dynamic)*calls, reused=stable*Math.max(0,calls-1);
 return {total,reused,uncached:total-reused,ratio:total?reused/total:0};
}
