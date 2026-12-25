// Deliberately scoped to Engineering Atlas; no animation libraries or network assets.
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let workflowTimer=[];
function clearWorkflow(){workflowTimer.forEach(clearTimeout);workflowTimer=[]}
function restartClass(el,cls){if(!el||reduced())return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
export function initAtlasMotion(){
  clearWorkflow();
  if(document.body.dataset.theme!=='hybrid')return;
  const main=document.querySelector('main');restartClass(main,'atlas-enter');
  const demo=document.querySelector('.atlas-hero-diagram');
  const control=document.getElementById('atlas-replay');
  const caption=document.getElementById('atlas-motion-caption');
  if(!demo||!control||!caption)return;
  function play(){
    clearWorkflow();
    demo.classList.remove('atlas-sequence-running');
    demo.dataset.phase='ready';
    caption.textContent='Agent ready.';
    if(reduced()){demo.dataset.phase='complete';caption.textContent='Checkpoint saved · Tool result returned · Ready to resume';return}
    void demo.offsetWidth;
    demo.classList.add('atlas-sequence-running');
    const phases=[
      [100,'persist','Saving execution state…'],
      [1250,'execute','Dispatching tool call…'],
      [2650,'resume','Restoring the checkpoint…'],
      [4050,'complete','Workflow complete · Ready to replay']
    ];
    for(const [delay,phase,text] of phases)workflowTimer.push(setTimeout(()=>{if(!demo.isConnected)return;demo.dataset.phase=phase;caption.textContent=text;if(phase==='complete')demo.classList.remove('atlas-sequence-running')},delay));
  }
  control.addEventListener('click',play);
  play();
}
export function pulseAtlasResult(el,error=false){if(!el)return;el.classList.remove('atlas-result-ok','atlas-result-error');restartClass(el,error?'atlas-result-error':'atlas-result-ok')}
export function animateAtlasStep(state){
  const el=document.querySelector('#sim-steps');if(!el)return;
  el.dataset.status=state.status;
  const done=el.querySelectorAll('.sim-step.done');
  if(state.status==='failed'){restartClass(el.querySelector('.sim-step.active'),'atlas-step-error');return}
  if(done.length)restartClass(done[done.length-1],'atlas-step-saved');
  if(state.status==='running')restartClass(el.querySelector('.sim-step.active'),'atlas-step-next');
}
