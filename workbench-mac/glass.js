const root=document.documentElement;
const shell=document.querySelector('.shell');
const toggle=document.querySelector('#sidebar-toggle');
const sidebar=document.querySelector('#sidebar');
const appearance=document.querySelector('#appearance');
const view=document.querySelector('#view-control');
const main=document.querySelector('#main');
let mode='gallery';
let collapsed=false;
try{mode=localStorage.getItem('workbench-glass-view')==='list'?'list':'gallery'}catch{}
function setAppearance(theme){
  root.dataset.theme=theme;
  document.querySelector('#appearance-text').textContent=theme==='dark'?'Dark appearance':'Light appearance';
  appearance.setAttribute('aria-label',theme==='dark'?'Switch to light appearance':'Switch to dark appearance');
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#202632':'#e8edf3';
  try{localStorage.setItem('workbench-glass-appearance',theme)}catch{}
}
setAppearance(root.dataset.theme==='dark'?'dark':'light');
appearance.addEventListener('click',()=>setAppearance(root.dataset.theme==='dark'?'light':'dark'));
function setSidebar(hide){
  collapsed=hide;shell.classList.toggle('sidebar-collapsed',hide);
  toggle.setAttribute('aria-expanded',String(!hide));sidebar.inert=hide;
}
setSidebar(window.matchMedia('(max-width: 740px)').matches);
toggle.addEventListener('click',()=>setSidebar(!collapsed));
sidebar.addEventListener('click',e=>{if(e.target.closest('a')&&window.matchMedia('(max-width: 740px)').matches)setSidebar(true)});
function refreshView(){
  main.classList.toggle('list-mode',mode==='list');
  view.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mode)));
}
view.addEventListener('click',e=>{
  const btn=e.target.closest('[data-view]');if(!btn)return;
  mode=btn.dataset.view;refreshView();
  try{localStorage.setItem('workbench-glass-view',mode)}catch{}
});
function updateShell(){
  const [section,id]=location.hash.replace(/^#\/?/,'').split('/');
  const titles={home:'Work',writing:'Writing',notes:'Notes',tools:'Tools',about:'About',project:'Work',tool:'Tools',article:'Writing',note:'Notes'};
  document.querySelector('#route-caption').textContent=titles[section||'home']||'Work';
  view.hidden=Boolean(section);refreshView();
  document.querySelectorAll('[data-pin]').forEach(a=>a.classList.toggle('active',section==='project'&&a.dataset.pin===id));
}
window.addEventListener('hashchange',updateShell);
updateShell();
