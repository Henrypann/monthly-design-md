'use strict';
// The application shell owns navigation; modules keep their own DOM and state.
const routes={
 overview:{title:'工作台总览',description:'查看当前主题、验收进度与固定的页面结构。'},
 comparison:{title:'三轨组件',description:'同一套组件与信息结构，对照经典深色、经典浅色和月度候选。'},
 palette:{title:'色彩 Token',description:'Glacial Tide 原创候选色板。主题调整视觉表达，页面结构保持稳定。'},
 acceptance:{title:'验收结果',description:'分开查看通过项、已知缺陷和发布前待验事项。'},
 principles:{title:'设计原则',description:'固定左侧导航，右侧承载模块与信息；布局作为长期契约维护。'}
};
const drawer=document.getElementById('nav-drawer');
const menuButton=document.getElementById('menu-toggle');
const title=document.getElementById('page-title');
let previousOverflow='';
function closeDrawer(){if(drawer.open)drawer.close();}
drawer.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;menuButton.setAttribute('aria-expanded','false');});
menuButton.addEventListener('click',()=>{previousOverflow=document.body.style.overflow;drawer.showModal();document.body.style.overflow='hidden';menuButton.setAttribute('aria-expanded','true');});
document.getElementById('close-drawer').addEventListener('click',closeDrawer);
drawer.addEventListener('keydown',event=>{
 if(event.key!=='Tab')return;
 const items=[...drawer.querySelectorAll('a[href],button:not([disabled])')];
 const first=items[0],last=items.at(-1);
 if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
 else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
});
drawer.addEventListener('click',event=>{if(event.target===drawer){const r=drawer.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDrawer();}});
matchMedia('(min-width:768px)').addEventListener('change',event=>{if(event.matches)closeDrawer();});
function renderRoute(moveFocus=false){
 let key=location.hash.slice(1)||'overview';
 if(!Object.hasOwn(routes,key)){key='overview';history.replaceState(null,'','#overview');}
 document.querySelectorAll('.module').forEach(section=>section.hidden=section.id!==key);
 document.querySelectorAll('.nav-link').forEach(link=>{if(link.hash==='#'+key)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
 title.textContent=routes[key].title;
 document.getElementById('page-description').textContent=routes[key].description;
 document.getElementById('context-current').textContent=routes[key].title;
 document.title=routes[key].title+' · Atelier 主题工作台';
 closeDrawer();
 if(moveFocus){title.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
}
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
 if(link.classList.contains('skip-link')){event.preventDefault();document.getElementById('main').focus();return;}
 if(Object.hasOwn(routes,link.hash.slice(1))&&link.hash===location.hash){event.preventDefault();renderRoute(true);}
}));
window.addEventListener('hashchange',()=>renderRoute(true));
// A direct hash URL must show the page header, not scroll past it to the module.
window.addEventListener('load',()=>window.scrollTo({top:0,behavior:'instant'}),{once:true});
renderRoute();
document.documentElement.classList.add('js-ready');

// Theme changes update semantic colors only, never shell geometry or routes.
const report=JSON.parse(document.getElementById('contrast-data').textContent);
document.getElementById('shell-theme').addEventListener('change',event=>{
 const theme=report.themes.find(t=>t.id===event.target.value);
 const mapping={ink:'text',muted:'textMuted',paper:'background',surface:'surface',teal:'accent','on-accent':'onAccent',line:'border',soft:'accentSoft'};
 Object.entries(mapping).forEach(([css,token])=>document.documentElement.style.setProperty('--'+css,theme.tokens[token]));
 document.documentElement.style.colorScheme=theme.id==='dark'?'dark':'light';
 document.getElementById('theme-status').textContent='界面主题已切换为 '+theme.label+'，布局保持不变。';
});
const grid=document.getElementById('theme-grid');
function setView(focus){grid.classList.toggle('focus-view',focus);grid.querySelectorAll('.theme-panel').forEach(panel=>panel.hidden=focus&&panel.id!=='theme-candidate');document.getElementById('view-all').setAttribute('aria-pressed',String(!focus));document.getElementById('view-candidate').setAttribute('aria-pressed',String(focus));}
document.getElementById('view-all').addEventListener('click',()=>setView(false));
document.getElementById('view-candidate').addEventListener('click',()=>setView(true));
document.querySelectorAll('.demo-save').forEach(button=>button.addEventListener('click',()=>{const input=document.getElementById('note-'+button.dataset.theme);const message=document.getElementById('message-'+button.dataset.theme);if(!input.value.trim()){message.textContent='请先写下一个目标。';input.focus();return;}message.textContent='已在本页保存：'+input.value.trim()+'（刷新后清除）';}));
document.getElementById('download-report').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download='theme-contrast-report.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);document.getElementById('download-status').textContent='对比度报告下载已触发。';});
