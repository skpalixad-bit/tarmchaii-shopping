// Runs last on every page
if(page==='map'){
 if(layers9.some(l=>l[0]===param.get('layer')))layer9=param.get('layer')
 $('#sheet .close').innerHTML=icon('close')
}
render()
if(page==='map'){
 if(province>=0){if(has3d)openSheet9(cur);else if(innerWidth<=800)$('.panel').scrollIntoView()}
 if(location.hash==='#quest')quests(cur)
 if(has3d)import('./map3d/map3d.js?v=17').catch(e=>{console.warn('3D map unavailable',e);flat9()})
 addEventListener('keydown',e=>{if(e.key==='Escape'&&has3d&&!d.open)closeSheet9()})
}
if(page==='contacts'){hash11();addEventListener('hashchange',hash11)}
if(page==='expats'&&location.hash==='#life')$('#life').scrollIntoView()
if(page==='guide')addEventListener('popstate',openHash7)
if(page==='board'&&location.hash.startsWith('#post'))document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'center'})
