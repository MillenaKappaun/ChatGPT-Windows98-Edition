(() => {
 const root=document.documentElement;
 function decorate(){
  if(!root.hasAttribute('data-w98')) return;
  for(const panel of document.querySelectorAll('aside.app-shell-left-panel')){
   for(const el of panel.querySelectorAll('a,button,[role="button"],[role="link"],[role="treeitem"]')){
    const t=(el.innerText||'').trim();
    if(!t || t.includes('\n') || t.length>180 || el.closest('[role="menu"],[role="dialog"]')) continue;
    if(el.querySelector('a,button,[role="button"],[role="link"]')) continue;
    if(el.querySelector('svg,img') && !el.matches('a[href*="/c/"]')) continue;
    if(!el.hasAttribute('data-w98-icon')) el.setAttribute('data-w98-icon','');
   }
  }
 }
 let timer;
 function schedule(){if(!timer)timer=setTimeout(()=>{timer=null;decorate()},160)}
 function apply({enabled=true,motion=true}){root.toggleAttribute('data-w98',enabled);root.toggleAttribute('data-w98-motion',enabled&&motion);schedule()}
 chrome.storage.local.get({enabled:true,motion:true},apply);
 chrome.storage.onChanged.addListener((c,a)=>{if(a==='local')chrome.storage.local.get({enabled:true,motion:true},apply)});
 new MutationObserver(records=>{if(records.some(r=>r.target.closest?.('aside.app-shell-left-panel')||Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches?.('aside.app-shell-left-panel')||n.querySelector?.('aside.app-shell-left-panel')))))schedule()}).observe(root,{childList:true,subtree:true});
})();

// Synchronize the two requested areas with the composer typeface.
(() => {
 const root=document.documentElement, saved=new Map(), watched=new WeakSet();
 const skip='svg,math,.katex,pre,code,kbd,samp,canvas,[role="img"],[class*="icon-font"],[class*="monaco-editor"]';
 let timer;
 function apply(el,family){
  if(!saved.has(el))saved.set(el,[el.style.getPropertyValue('font-family'),el.style.getPropertyPriority('font-family')]);
  if(el.style.getPropertyValue('font-family')!==family||el.style.getPropertyPriority('font-family')!=='important')el.style.setProperty('font-family',family,'important');
 }
 function scan(scope,family){
  if(scope instanceof ShadowRoot&&!watched.has(scope)){observer.observe(scope,{childList:true,subtree:true,characterData:true});watched.add(scope)}
  for(const el of scope.querySelectorAll('*')){
   if(el.closest(skip)||el.closest('form'))continue;
   if(el instanceof HTMLElement){
    if(el.shadowRoot)scan(el.shadowRoot,family);
    if(Array.from(el.childNodes).some(n=>n.nodeType===3&&n.nodeValue.trim())||el.matches('button,input,select,textarea'))apply(el,family);
   }
  }
 }
 function run(){timer=null;const enabled=root.hasAttribute('data-w98');
  for(const [el,old] of saved){if(!enabled||!el.isConnected){if(old[0])el.style.setProperty('font-family',old[0],old[1]);else el.style.removeProperty('font-family');saved.delete(el)}}
  if(!enabled)return;
  const editor=document.querySelector('main form [contenteditable="true"][role="textbox"],main form textarea');
  if(!editor)return;
  const leaf=editor.querySelector('p,span')||editor;
  const family=getComputedStyle(leaf).fontFamily;
  for(const scope of document.querySelectorAll('aside.app-shell-left-panel,main'))scan(scope,family);
 }
 function schedule(){if(!timer)timer=setTimeout(run,180)}
 const observer=new MutationObserver(schedule);observer.observe(root,{childList:true,subtree:true,characterData:true});new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['data-w98']});schedule();
})();

