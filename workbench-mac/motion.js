// A progressive enhancement: navigation is still synchronous without native
// view transitions or when the visitor prefers reduced motion.
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let current=null,revision=0;
let fallbackOverlay=null;
const native=()=>typeof document.startViewTransition==='function';
const named=new Set();
function name(el,value){
  if(!el)return;
  el.style.viewTransitionName=value;
  named.add(el);
}
function clearNames(){
  for(const el of named)el.style.removeProperty('view-transition-name');
  named.clear();
}
function transition(update,before=()=>{},after=()=>{}){
  const version=++revision;
  const interrupted=Boolean(current);
  if(current){current.skipTransition();current=null}
  clearNames();
  if(reduced()||!native()||interrupted){
    update();
    return;
  }
  before();
  const t=document.startViewTransition(()=>{
    if(version!==revision)return;
    update();
    after();
  });
  current=t;
  t.finished.catch(()=>{}).finally(()=>{
    if(version!==revision)return;
    clearNames();
    current=null;
  });
}
const main=document.querySelector('#main');
function selectPreview(id){
  const match=[...main.querySelectorAll('[data-project]')].find(el=>el.dataset.project===id);
  return match?.querySelector('.window');
}
function isGallery(hash){return !hash||hash==='#/'||hash==='#'}
function projectId(hash){
  const [,section,id]=hash.split('/');
  return ['project','tool'].includes(section)?id:null;
}
export function navigateWithMotion(render){
  const previous=main.dataset.currentRoute;
  const next=location.hash||'#/';
  const update=()=>{render();main.dataset.currentRoute=next};
  if(previous===undefined){update();main.classList.add('first-entrance');return}
  main.classList.remove('first-entrance');
  if(previous===next){update();return}
  // Morph only the relevant embedded software window, not the surrounding cards.
  const id=isGallery(previous)?projectId(next):isGallery(next)?projectId(previous):null;
  // Keep the sidebar instantly responsive. Reserve the native shared-element
  // animation for opening a project from the gallery; ordinary routes fade in.
  if(!id){
    revision++;
    if(current){current.skipTransition();current=null}
    clearNames();fallbackOverlay?.remove();fallbackOverlay=null;
    update();animateIn(main);
    return;
  }
  const mark=()=>{
    if(!id)return;
    const el=selectPreview(id);
    if(el&&el.getBoundingClientRect().bottom>0&&el.getBoundingClientRect().top<window.innerHeight)
      name(el,'workbench-preview');
  };
  if(!native()&&!reduced()){
    const source=id?selectPreview(id):null;
    const rect=source?.getBoundingClientRect();
    const clone=source&&rect?.bottom>0&&rect.top<window.innerHeight?source.cloneNode(true):null;
    fallbackOverlay?.remove();fallbackOverlay=null;
    update();
    const dest=id?selectPreview(id):null;
    if(clone&&dest) morphPreview(clone,rect,dest);
    else animateIn(main);
    return;
  }
  let share=false;
  transition(update,()=>{mark();share=named.size>0},()=>{if(share)name(selectPreview(id),'workbench-preview')});
}
export function filterWithMotion(update){
  const tiles=[...main.querySelectorAll('.tile[data-project]')];
  if(!native()&&!reduced()){
    for(const tile of tiles)tile.getAnimations().filter(a=>a.id==='workbench-reflow').forEach(a=>a.cancel());
    const before=new Map(tiles.filter(t=>t.offsetWidth).map(t=>[t,t.getBoundingClientRect()]));
    update();
    tiles.filter(t=>t.offsetWidth).forEach((tile,i)=>{
      const old=before.get(tile),now=tile.getBoundingClientRect();
      const start=old?{transform:`translate(${old.x-now.x}px,${old.y-now.y}px) scale(${old.width/now.width},${old.height/now.height})`,opacity:1}:{transform:'translateY(12px) scale(.985)',opacity:0};
      const a=tile.animate([start,{transform:'none',opacity:1}],{duration:450,delay:old?0:i*25,easing:'cubic-bezier(.22,.8,.25,1)',fill:'backwards'});
      a.id='workbench-reflow';
    });
    return;
  }
  const mark=()=>tiles.forEach(el=>name(el,'tile-'+el.dataset.project));
  transition(update,mark,mark);
}
function morphPreview(clone,from,dest){
  const to=dest.getBoundingClientRect();
  if(!to.width||!to.height){animateIn(main);return}
  // The fixed, inert clone provides the same sense of continuity in browsers
  // without native View Transitions; the destination remains interactive.
  clone.classList.add('preview-flight');
  clone.setAttribute('aria-hidden','true');clone.inert=true;
  Object.assign(clone.style,{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px'});
  document.body.append(clone);fallbackOverlay=clone;
  const duration=520,easing='cubic-bezier(.22,.8,.25,1)';
  const moving=clone.animate([{transform:'none',opacity:1},{transform:`translate(${to.left-from.left}px,${to.top-from.top}px) scale(${to.width/from.width},${to.height/from.height})`,opacity:0}],{duration,easing,fill:'both'});
  dest.animate([{opacity:0},{opacity:0,offset:.28},{opacity:1}],{duration,easing,fill:'backwards'});
  animateIn(main.querySelector('.pagehead')||main.querySelector('.intro'));
  moving.finished.catch(()=>{}).finally(()=>{clone.remove();if(fallbackOverlay===clone)fallbackOverlay=null});
}
function animateIn(el){
  if(!el||reduced())return;
  el.animate([{opacity:.65,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
}
export function feedback(el,kind='success'){
  if(!el||reduced())return;
  const color=kind==='error'?'#c87b733d':'#6b9e7830';
  el.getAnimations().filter(a=>a.id==='workbench-feedback').forEach(a=>a.cancel());
  const anim=el.animate([{boxShadow:'0 0 0 0 '+color},{boxShadow:'0 0 0 5px '+color},{boxShadow:'0 0 0 0 transparent'}],{duration:500,easing:'ease-out'});
  anim.id='workbench-feedback';
}
export function revealRows(el){
  if(!el||reduced())return;
  [...el.children].slice(0,8).forEach((row,i)=>row.animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:200,delay:i*22,easing:'ease-out',fill:'backwards'}));
}
