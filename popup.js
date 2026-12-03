const enabled=document.getElementById('enabled'),motion=document.getElementById('motion');
chrome.storage.local.get({enabled:true,motion:true},s=>{enabled.checked=s.enabled;motion.checked=s.motion;});
for(const el of [enabled,motion]) el.addEventListener('change',()=>chrome.storage.local.set({[el.id]:el.checked}));
