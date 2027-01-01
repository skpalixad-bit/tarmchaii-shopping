// Runs last on every page
if(page==='map'){
 if(layers9.some(l=>l[0]===param.get('layer')))layer9=param.get('layer')
 $('#sheet .close').innerHTML=icon('close')
}
// the map goes first: pictures further down the page wait until it is drawn, or until someone scrolls
if(has3d){const r=document.documentElement,go=()=>r.classList.remove('wait');r.classList.add('wait');addEventListener('scroll',go,{once:true,passive:true});setTimeout(go,9000);new MutationObserver((_,o)=>{if($('#land.awake')||!$('#land')){go();o.disconnect()}}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class']})}
render()
if(page==='map'){
 if(province>=0){if(has3d)openSheet9(cur);else if(innerWidth<=800)$('.panel').scrollIntoView()}
 if(location.hash==='#quest')quests(cur)
 if(has3d)import('./map3d/map3d.js?v=21').catch(e=>{console.warn('3D map unavailable',e);document.documentElement.classList.remove('wait');flat9()})
 addEventListener('keydown',e=>{if(e.key==='Escape'&&has3d&&!d.open)closeSheet9()})
}
if(page==='contacts'){hash11();addEventListener('hashchange',hash11)}
if(page==='expats'&&location.hash==='#life')$('#life').scrollIntoView()
if(page==='guide')addEventListener('popstate',openHash7)
if(page==='board'&&location.hash.startsWith('#post'))document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'center'})
