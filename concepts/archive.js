const select=document.querySelector('#concept-select');
const panels=[...document.querySelectorAll('.viz-carousel > section[data-variant]')];
for(const [i,panel] of panels.entries()){const opt=document.createElement('option');opt.value=i;opt.textContent=panel.dataset.variant;select.append(opt)}
const show=()=>panels.forEach((p,i)=>p.hidden=i!==Number(select.value));select.addEventListener('change',show);show();
const glyphs={'house':'⌂','book-open':'▤','notebook':'▱','notebook-pen':'▱','layers':'▧','wrench':'⌘','flask-conical':'⚗','bookmark':'◇','user-round':'◉','search':'⌕','arrow-right':'→','arrow-up-right':'↗','chevron-right':'›','chevron-down':'⌄','clock':'◷','folder':'▣','folder-open':'▣','file-text':'▤','file-code':'‹›','braces':'{}','binary':'01','git-branch':'⑂','workflow':'↳','activity':'∿','box':'□','compass':'◈','terminal':'›_','pin':'◇','layout-dashboard':'▦'};
for(const el of document.querySelectorAll('[data-lucide]')){el.textContent=glyphs[el.dataset.lucide]||'·';el.setAttribute('aria-hidden','true')}
