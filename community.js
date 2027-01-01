// Events, foreign-community groups and the text around the 3D map.
// Listings were read on 31 Dec 2026. Text pairs are [Lao, English]. Province numbers follow P in index.html.
const VON='https://vientianeon.com/',LW='https://events.laosway.com/en/events/',ARC='https://www.asiaruncalendar.com/laos',EW='https://ewent.la/'
const lo9=x=>x[+en]
const months9=[['ມັງກອນ','Jan'],['ກຸມພາ','Feb'],['ມີນາ','Mar'],['ເມສາ','Apr'],['ພຶດສະພາ','May'],['ມິຖຸນາ','Jun'],['ກໍລະກົດ','Jul'],['ສິງຫາ','Aug'],['ກັນຍາ','Sep'],['ຕຸລາ','Oct'],['ພະຈິກ','Nov'],['ທັນວາ','Dec']]
// today in Laos, as YYYY-MM-DD
const today9=new Date(Date.now()+7*36e5).toISOString().slice(0,10)
const addDays9=(d,n)=>new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10)

/* ---------- Dated events. k: fest, sport, market, play. s: 0 fixed, 1 announced, 2 estimate, 3 set by each village ---------- */
const events9=[
{g:'countdown',a:'2026-12-29',b:'2026-12-31',n:['ນັບຖອຍຫຼັງປີໃໝ່ ປະຕູໄຊ','Vientiane Countdown at Patuxai'],p:13,k:'fest',s:1,w:['ປະຕູໄຊ, ວຽງຈັນ. ເຂົ້າຟຣີ','Patuxai, Vientiane. Free entry'],u:VON+'events/vientiane-countdown-20261229'},
{g:'market',a:'2026-12-25',b:'2027-01-03',n:['ຕະຫຼາດຄຣິສມາດ ແລະ ປີໃໝ່','Christmas and Countdown Market'],p:13,k:'market',s:1,w:['Vientiane Center, ຊັ້ນ 1','Vientiane Center, first floor'],u:VON+'events/vientiane-center-christmas-countdown-20261225'},
{g:'chess',a:'2027-01-02',b:'2027-01-03',n:['ແຂ່ງໝາກຮຸກ Vientiane Open ຄັ້ງທີ 17','17th Vientiane Open Chess Tournament'],p:13,k:'play',s:1,w:['ຄະນະກຳມະການໂອລິມປິກແຫ່ງຊາດລາວ, 10:00','National Olympic Committee of Laos, 10:00'],u:VON+'events/vientiane-open-chess-17th-20270102'},
{g:'pickle',a:'2027-01-09',b:'2027-01-09',n:['Laos Pickleball Major ລຸ້ນເຍົາວະຊົນ','Laos Pickleball Major, juniors'],p:13,k:'sport',s:1,w:['Ruby Sports Pickleball Club','Ruby Sports Pickleball Club'],u:LW+'laos-pickleball-major-junior-px67e'},
{g:'japan',a:'2027-01-15',b:'2027-01-16',n:['ບຸນປີໃໝ່ຍີ່ປຸ່ນ','Japanese New Year Festival'],p:13,k:'fest',s:1,w:['ສະຖາບັນລາວ-ຍີ່ປຸ່ນ, 09:30–16:00','Laos–Japan Institute, 09:30–16:00'],u:LW+'japanese-new-year-festival-2027-o3j3q'},
{g:'pickle',a:'2027-01-16',b:'2027-01-16',n:['ແຂ່ງພິກເກິລບອລທີມ 12 ນັກສັດ','Zodiac Team Pickleball Championship'],p:13,k:'sport',s:1,w:['Ruby Sport. ມາເບິ່ງໄດ້','Ruby Sport. Spectators welcome'],u:VON+'events/ruby-sport-zodiac-team-pickleball-20270116'},
{g:'trail',a:'2027-01-17',b:'2027-01-17',n:['ແລ່ນປ່າ V Trail Laos','V Trail Laos'],p:14,k:'sport',s:1,w:['ວັງວຽງ. 10, 18, 30 ແລະ 50 ກມ','Vang Vieng. 10, 18, 30 and 50 km'],u:ARC,k2:'v-trail-2027'},
{g:'road',a:'2027-02-18',b:'2027-02-18',n:['ມາຣາທອນວຽງຈັນ Indian Ocean Challenge','Laos Vientiane Marathon, Indian Ocean Challenge'],p:13,k:'sport',s:1,w:['ສວນເຈົ້າອະນຸວົງ. 42 ກມ','Chao Anouvong Park. 42 km'],u:ARC},
{g:'stupa',a:'2027-02-21',b:'2027-02-21',n:['ບຸນພະທາດສີໂຄດຕະບອງ','That Sikhottabong Festival'],p:6,k:'fest',s:2,w:['ພະທາດສີໂຄດຕະບອງ, ທ່າແຂກ','That Sikhottabong, Thakhek'],u:'https://www.asiantrails.travel/destinations/laos-events/'},
{g:'road2',a:'2027-02-21',b:'2027-02-21',n:['ເຄິ່ງມາຣາທອນວັງວຽງ','Vang Vieng Half Marathon'],p:14,k:'sport',s:1,w:['ໂຮງຮຽນປະຖົມນາທອງ, 05:00. 5, 10 ແລະ 21 ກມ','Nathong Primary School, 05:00. 5, 10 and 21 km'],u:LW+'vangvieng-half-marathon-2027-f62bu',k2:'vangvieng-half-marathon-2027'},
{g:'stage',a:'2027-02-26',b:'2027-02-28',n:['L.A.O. Festival ດົນຕີ ແລະ ສິລະປະ','L.A.O. Festival, Lao Art Odyssey'],p:14,k:'fest',s:1,w:['Vang Vieng Interpark, ວັງວຽງ. ດົນຕີເອເລັກໂທຣນິກ','Vang Vieng Interpark. Electronic music and art'],u:'https://laoartodyssey.com/',k2:'festival-lao-art-odyssey'},
{g:'road',a:'2027-03-07',b:'2027-03-07',n:['ເຄິ່ງມາຣາທອນສາກົນວຽງຈັນ','Vientiane International Half Marathon'],p:13,k:'sport',s:1,w:['ວຽງຈັນ. ຈຸດເລີ່ມຍັງບໍ່ປະກາດ','Vientiane. Start venue to be announced'],u:ARC},
...fest7.map((f,j)=>({g:['hmong','elephant','vatphou','pimai','rocket','candle','race','fireboat','race','thatluang'][j],a:['2026-12-01','2027-02-08','2027-02-19','2027-04-14','2027-05-01','2027-07-18','2027-08-31','2027-10-15','2027-10-16','2027-11-13'][j],b:f[0],n:f[2],p:f[3],k:'fest',s:f[4],w:f[5],l:f[4]===3?f[1]:0,u:'https://www.idctravel.com/blog/festivals-in-laos.html'}))
].sort((x,y)=>x.a<y.a?-1:1)
const next9=(days=400)=>{const l=addDays9(today9,days);const k=e=>(e.a<today9?today9:e.a)+e.b;return events9.filter(e=>e.b>=today9&&e.a<=l).sort((x,y)=>k(x)<k(y)?-1:1)}
function date9(e){
 if(e.l)return lo9(e.l)
 const [A,B]=[e.a,e.b].map(x=>[+x.slice(8),+x.slice(5,7)-1]),m=x=>lo9(months9[x])
 return A[1]===B[1]?(A[0]===B[0]?A[0]:A[0]+'–'+B[0])+' '+m(A[1]):A[0]+' '+m(A[1])+' – '+B[0]+' '+m(B[1])
}

/* ---------- Every week. d: days (0 = Sunday). c: 1 listed this month, 0 older listing, ask first ---------- */
const week9=[
{i:'shoe',v:'go',d:[1],h:'17:00',n:['ແລ່ນ Hash ໃນເມືອງ','Monday town hash run'],w:['ຈຸດນັດພົບປ່ຽນທຸກອາທິດ','Meeting point changes weekly'],u:'https://hashlaos.com/',c:0},
{i:'cup',v:'eat',d:[2,4,6],h:'14:00',n:['ຊີມກາເຟຟຣີ','Free public coffee cupping'],w:['Torch Coffee, ບ້ານທ່າພະລານໄຊ','Torch Coffee, Ban Thapalanxay'],u:VON+'events/torch-coffee-public-cupping-20270102',c:1},
{i:'pickle',v:'go',d:[2,3,4],h:'18:00',n:['ພິກເກິລບອລພົບໝູ່','MITS Pickleball Social'],w:['Le Society. 150,000\u00a0₭ ລວມໄມ້ ແລະ ເຄື່ອງດື່ມ','Le Society. 150,000\u00a0₭ with paddle and a drink'],u:VON+'regular-events/mits-pickleball-social',c:1,f:'2027-01-05'},
{i:'dance',v:'fun',d:[4],h:'20:30',n:['ເຕັ້ນລາຕິນຟຣີ','Free Latin dance social'],w:['The Blues Box. ຫ້ອງຮຽນເລີ່ມ 18:00','The Blues Box. Class from 18:00'],u:VON+'events/blues-box-latin-dance-class-20261231',c:1},
{i:'chess',v:'play',d:[5],h:'19:00',n:['ໝາກຮຸກຄືນວັນສຸກ','Friday chess'],w:['The Saloon. ຫຼິ້ນບໍ່ເປັນກໍມາໄດ້','The Saloon. Newcomers can learn on the night'],u:VON+'events/saloon-friday-chess-20270101',c:1},
{i:'shoe',v:'go',d:[6],h:['ເຊົ້າ','Morning'],n:['ແລ່ນກັບ Vientiane City Run Club','Vientiane City Run Club'],w:['ສວນນ້ຳພຸ','Namphu Park'],u:'https://laotiantimes.com/2025/08/01/vientianes-running-boom-more-than-just-exercise-its-a-movement/',c:0},
{i:'dance',v:'fun',d:[6],h:'17:00',n:['ຮຽນບາຊາຕາ ແລະ ຊາລຊາ','Bachata and salsa classes'],w:['The Blues Box. ມາຄົນດຽວໄດ້','The Blues Box. No partner needed'],u:VON+'events/blues-box-bachata-class-20270102',c:1},
{i:'stall',v:'buy',d:[6,0],h:'11:00',n:['ຕະຫຼາດນ້ອຍ ສິລະປະ ແລະ ຫັດຖະກຳ','Ta Lard Noy art and craft market'],w:['ຮ້ານ Le Padaek, ຮອດ 20:00','Le Padaek, until 20:00'],u:VON+'events/ta-lard-noy-20270102',c:1},
{i:'chess',v:'play',d:[6,0],h:'15:00',n:['ສະໂມສອນໝາກຮຸກ','Weekend Chess Club'],w:['Vientiane Chess Academy, ຖະໜົນຂຸນບູລົມ','Vientiane Chess Academy, Khun Bu Lom Road'],u:VON+'regular-events/vientiane-weekend-chess-club',c:1,f:'2027-01-09'},
{i:'yoga',v:'go',d:[4,5,6,0],h:'16:30',n:['ໂຍຄະຟຣີແຄມຂອງ','Free riverside yoga flow'],w:['ສວນເຈົ້າອະນຸວົງ','Chao Anouvong Park'],u:VON+'events/yoga-dance-flow-chao-anouvong-20270102',c:1},
{i:'rugby',v:'go',d:[0],h:'09:30',n:['ທັດຊ໌ຣັກບີ້','Touch rugby'],w:['Vientiane Buffalos, ໃກ້ບ້ານພັກທູດສະຫະລັດ','Vientiane Buffalos, near the US Ambassador’s Residence'],u:'https://jclao.com/sports-and-fitness-in-vientiane/',c:0},
{i:'dance',v:'fun',d:[0],h:'20:30',n:['ຄືນຊາລຊາຟຣີ','Free salsa night'],w:['Café Indochine','Café Indochine'],u:VON+'events/cafe-indochine-salsa-20270103',c:1},
{i:'phrases',v:'talk',d:[0,1,2,3,4,5,6],h:'09:00, 17:00',n:['ຊ່ວຍນັກຮຽນຝຶກພາສາອັງກິດ','Help students practise English'],w:['Big Brother Mouse, ຫຼວງພະບາງ','Big Brother Mouse, Luang Prabang'],u:'https://www.bigbrothermouse.com/englishpractice.html',c:0,p:8}
]
const time9=x=>Array.isArray(x.h)?lo9(x.h):x.h,key9=x=>Array.isArray(x.h)?'06':x.h
const on9=(day,date=today9)=>week9.filter(x=>x.d.includes(day)&&(!x.f||date>=x.f)).sort((a,b)=>key9(a)<key9(b)?-1:1)

/* ---------- Groups. g: meet, sport, learn. y: when the source was dated ---------- */
const groups9=[
{i:'cal',g:'meet',n:'VientianeON',t:['ປະຕິທິນກິດຈະກຳພາສາອັງກິດ ອັບເດດທຸກມື້ ມີໜັງພາກອັງກິດ ແລະ ກິດຈະກຳເດັກ','English event calendar, updated daily, with English-language films and things for kids'],y:'12/2026',u:VON},
{i:'world',g:'meet',n:'InterNations Vientiane',t:['ຊຸມຊົນຄົນຕ່າງປະເທດ ມີສະມາຊິກໃນວຽງຈັນ 1,964 ຄົນ ຕ້ອງສະໝັກກ່ອນ','Expat network listing 1,964 members in Vientiane. Registration needed'],y:'12/2026',u:'https://www.internations.org/vientiane-expats'},
{i:'give',g:'meet',n:'WIG Laos',t:['ກຸ່ມອາສາທຸກສັນຊາດ ຕັ້ງແຕ່ປີ 1990 ມີກາເຟຍາມເຊົ້າ ແລະ ຕະຫຼາດການກຸສົນປະຈຳປີ','Volunteers of all nationalities since 1990. Coffee mornings and a yearly charity bazaar'],y:'2017',u:'https://jclao.com/wig-who-we-are-and-what-we-do/'},
{i:'ask',g:'meet',n:'Expat.com',t:['ກະດານຖາມຕອບສຳລັບຄົນທີ່ກຳລັງຍ້າຍມາຢູ່ວຽງຈັນ','Questions and answers for people moving to Vientiane'],y:'12/2025',u:'https://www.expat.com/en/destination/asia/laos/vientiane/'},
{i:'shoe',g:'sport',n:'Vientiane Hash House Harriers',t:['ແລ່ນ ຫຼື ຍ່າງຕາມຮອຍ ແລ້ວກິນດື່ມນຳກັນ ໃຜກໍເຂົ້າຮ່ວມໄດ້','Run or walk a marked trail, then eat and drink together. Open to anyone'],y:'2019',u:'https://hashlaos.com/'},
{i:'rugby',g:'sport',n:'Vientiane Buffalos',t:['ສະໂມສອນຣັກບີ້ລາວ ແລະ ຕ່າງປະເທດ ມີທີມຊາຍ ແລະ ຍິງ','Lao and international rugby club with men’s and women’s teams'],y:'2026',u:'https://www.laorugby.com/club-rugby'},
{i:'shoe',g:'sport',n:'Vientiane City Run Club',t:['ແລ່ນເຊົ້າວັນເສົາຈາກສວນນ້ຳພຸ','Saturday morning runs from Namphu Park'],y:'08/2025',u:'https://laotiantimes.com/2025/08/01/vientianes-running-boom-more-than-just-exercise-its-a-movement/'},
{i:'book',g:'learn',n:'Institut français du Laos',t:['ຮຽນພາສາຝຣັ່ງ, ຫໍສະໝຸດ ແລະ ງານວັດທະນະທຳ ໃນວຽງຈັນ ແລະ ຫຼວງພະບາງ','French classes, library and culture events in Vientiane and Luang Prabang'],y:'12/2026',u:'https://www.if-laos.org/en/'},
{i:'phrases',g:'learn',n:'Big Brother Mouse',t:['ນັກທ່ອງທ່ຽວມາລົມພາສາອັງກິດກັບນັກຮຽນລາວໄດ້ ບໍ່ຕ້ອງຈອງ','Visitors drop in to talk English with Lao students in Luang Prabang'],y:'',u:'https://www.bigbrothermouse.com/englishpractice.html',p:8}
]

/* ---------- 3D map: layers, mascots, pins ---------- */
let layer9='places',kind9='all',when9='30',day9=new Date(today9).getUTCDay(),group9='all'
const layers9=[['places','boun',['ສະຖານທີ່','Places']],['events','niao',['ກິດຈະກຳ','Events']],['people','champa',['ຊຸມຊົນ','People']],['travel','naka',['ເດີນທາງ','Travel']]]
// one landmark per province: [lat, lon, province, Lao, English, 1 = always labelled]
const marks9=[[19.2325,101.6531,0,'ສູນອະນຸລັກຊ້າງ','Elephant Conservation Center',1],[15.106,107.4235,1,'ໜອງຟ້າ','Nong Fa Lake'],[20.2721,100.4151,2,'ປ້ອມກາໂນ','Fort Carnot',1],[18.38,103.66,3,'ປາກຊັນ','Paksan'],[14.8486,105.8144,4,'ວັດພູ','Vat Phou',1],[20.3885,104.2844,5,'ຖ້ຳວຽງໄຊ','Vieng Xai Caves',1],[17.96,104.75,6,'ຖ້ຳກອງລໍ','Kong Lor Cave',1],[20.9515,101.383,7,'ປ່ານ້ຳຫ້າ','Nam Ha forest'],[19.8974,102.1431,8,'ວັດຊຽງທອງ','Wat Xieng Thong',1],[20.69,101.99,9,'ພູທາດ','Phou That'],[21.68,102.1,10,'ສວນຊາຜົ້ງສາລີ','Phongsaly tea gardens',1],[15.5323,106.2731,11,'ຕາດເລາະ','Tad Lo'],[16.57,104.77,12,'ເມືອງເກົ່າສະຫວັນ','Savannakhet Old Town',1],[17.9766,102.6364,13,'ພະທາດຫຼວງ','Pha That Luang',1],[18.9238,102.4463,14,'ວັງວຽງ','Vang Vieng',1],[18.8976,103.0924,15,'ອະນຸວົງ','Anouvong'],[15.2438,106.7515,16,'ຕາດແຝກ','Tad Faek'],[19.4291,103.1538,17,'ທົ່ງໄຫຫີນ','Plain of Jars',1]]
// where each province name sits: [lat, lon]
const names9=[[19.25,101.2],[14.85,107.15],[20.2,100.6],[18.2,104.55],[14.5,105.8],[20.3,104.1],[17.65,105.3],[20.95,101.2],[19.95,102.55],[20.5,101.85],[21.5,102.15],[15.85,106.35],[16.5,105.55],[17.9,102.75],[18.55,102.2],[18.9,103.3],[15.4,106.9],[19.5,103.5]]
const rail9=[[18.06,102.71],[18.93,102.43],[19.8672,102.214],[20.67,101.99],[21.05,101.67],[21.19,101.68]]
function pins9(){
 const at=i=>marks9[i]
 if(layer9==='places')return names9.map(([a,b],i)=>({lat:a,lon:b,i,t:P[i][+en],name:true}))
 if(layer9==='events'){const by={};for(const e of next9(150))(by[e.p]=by[e.p]||[]).push(e);return Object.entries(by).map(([i,l])=>({lat:at(i)[0],lon:at(i)[1],i:+i,t:date9(l[0]),n:l.length,big:true,hot:true,quiet:![8,13,4].includes(+i),left:[0,8,4].includes(+i)}))}
 if(layer9==='people')return [[13,on9(day9).filter(x=>x.p!==8).length],[8,on9(day9).filter(x=>x.p===8).length]].map(([i,n])=>({lat:at(i)[0],lon:at(i)[1],i,t:P[i][+en],n,big:true,hot:true,left:i===8}))
 return rail9.map((s,j)=>({lat:s[0],lon:s[1],i:[13,14,8,9,7,7][j],t:lo9(stations7[j]),big:j!==4,station:j}))
}
function say9(){
 const touch=matchMedia('(hover:none)').matches,e=next9()[0]
 return {places:touch?t('ແຕະແຂວງທີ່ຢາກໄປໄດ້ເລີຍ','Tap a province'):t('ສະບາຍດີ! ຊີ້ໃສ່ແຂວງໃດກໍໄດ້','Sabaidee! Point at any province'),events:e?t('ງານຕໍ່ໄປ: ','Next up: ')+lo9(e.n):'',people:t('ວຽງຈັນມື້ນີ້ມີ ','')+on9(day9).filter(x=>x.p!==8).length+t(' ບ່ອນໃຫ້ພົບໝູ່',' places to meet people in Vientiane today'),travel:t('ວຽງຈັນໄປຫຼວງພະບາງ ປະມານ 2 ຊົ່ວໂມງ','Vientiane to Luang Prabang in about 2 hours')}[layer9]
}
// what the hover card shows
function pic9(i,s){const j=i-(i>8)-(i>14),f=(a,b)=>s?a+'-s.webp':a+b;return i===8?`url(${f(0,'.jpg')}) center/cover`:i===14?`url(${f(2,'.jpg')}) center/cover`:`url(${f('atlas','.webp')}) ${j%4*100/3}% ${Math.floor(j/4)*100/3}% / 400% auto`}
function hover9(i){
 const p=P[i],e=next9().find(e=>e.p===i)
 return `<i style="background:${pic9(i)}"></i><b>${p[+en]}</b><span>${p[2+(+en)]}<br>${p[4+(+en)]}</span>${e?`<em>${date9(e)}: ${lo9(e.n)}</em>`:''}`
}
function setLayer9(k){layer9=k;closeSheet9(false);land9();const b=$('.cast9 [aria-pressed=true]');b.classList.add('hop');b.focus({preventScroll:true});window.map3d?.layer()}
function openSheet9(i){$('#land').classList.add('open');$('#sheet').inert=false;name9();history.replaceState(null,'','?'+at(i));window.map3d?.focus(i)}
function closeSheet9(back=true){$('#land').classList.remove('open');$('#sheet').inert=true;if(location.search)history.replaceState(null,'',location.pathname);name9();if(back)window.map3d?.focus(-1)}
function train9(a,b){from7=a;to7=b;guide7(4,cur)}
function land9(){
 if(!has3d)return
 const row=(a,b,c,f,i=-1,pic)=>`<button class="row9" onclick="${f}" ${i<0?'':`onmouseenter="window.map3d?.hint(${i})" onmouseleave="window.map3d?.hint(-1)"`}>${pic?`<i class="th9" style="background:${pic9(i,1)}"></i>`:''}<time>${a}</time><span><b>${b}</b><small>${c}</small></span></button>`
 const list={
  places:[8,14,17,4].map(i=>row('',P[i][+en],marks9[i][3+(+en)],`pick(${i})`,i,true)).join(''),
  events:next9().slice(0,4).map(e=>row(date9(e),lo9(e.n),P[e.p][+en],`pick(${e.p})`,e.p)).join('')+`<button class="more9" onclick="go('events')">${t('ເບິ່ງງານທັງໝົດ','See all events')}</button>`,
  people:on9(day9).slice(0,4).map(x=>row(time9(x),lo9(x.n),lo9(x.w),"go('abroad')")).join('')+`<button class="more9" onclick="go('abroad')">${t('ເບິ່ງນັດພົບທັງອາທິດ','See the whole week')}</button>`,
  travel:[[0,2],[0,1],[1,2],[2,5]].map(([a,b])=>row('',lo9(stations7[a])+' – '+lo9(stations7[b]),'≈ '+(fares7[a+'-'+b]?.[0]??'')+',000\u00a0₭',`train9(${a},${b})`)).join('')+`<button class="more9" onclick="guide7(4,cur)">${t('ລົດເມ, ເຮືອ ແລະ ດ່ານ','Buses, boats and borders')}</button>`}[layer9]
 $('#ui9').innerHTML=`<h1>${t('ສະບາຍດີ, ຢາກໄປໃສ?','Sabaidee! Where to?')}</h1><div class="find9"><button onclick="findPlace()">${icon('search')}<span>${t('ຊອກບ່ອນທ່ຽວ','Find a place')}</span></button><select aria-label="${t('ເລືອກແຂວງ','Choose a province')}" onchange="pick(+this.value)"><option value="" hidden>${t('ເລືອກແຂວງ','Province')}</option>${P.map((p,i)=>`<option value="${i}">${p[+en]}</option>`).join('')}</select></div>
<div class="cast9" role="group" aria-label="${t('ສິ່ງທີ່ສະແດງໃນແຜນທີ່','What the map shows')}">${layers9.map(([k,m,n])=>`<button aria-pressed="${layer9===k}" onclick="setLayer9('${k}')"><span><img src="map3d/${m}.webp" alt="" width="112" height="126"></span>${lo9(n)}</button>`).join('')}</div><div class="list9">${list}</div>`
 $('#zoom9').innerHTML=[['−','out',t('ຊູມອອກ','Zoom out')],['+','in',t('ຊູມເຂົ້າ','Zoom in')],['<span>'+t('ທັງປະເທດ','Whole country')+'</span>','home',t('ເບິ່ງທັງປະເທດ','Whole country')]].map(([a,b,c])=>`<button aria-label="${c}" title="${c}" onclick="window.map3d?.zoom('${b}')">${a}</button>`).join('')
 $('#sheet .close').ariaLabel=t('ປິດ','Close')
}

/* ---------- Events page and expats page ---------- */
const kinds9=[['all',['ທັງໝົດ','Everything']],['fest',['ບຸນ','Festivals']],['sport',['ແລ່ນ ແລະ ກິລາ','Runs and sport']],['market',['ຕະຫຼາດ','Markets']],['play',['ແຂ່ງຂັນ ແລະ ເກມ','Games']]]
const st9=()=>[t('ວັນແນ່ນອນ','Date is set'),t('ຜູ້ຈັດບອກແລ້ວ','Confirmed by organiser'),t('ວັນປະມານ','Date may move'),t('ບ້ານເລືອກວັນເອງ','Village picks the day')]
const days15=()=>t(['ວັນອາທິດ','ວັນຈັນ','ວັນອັງຄານ','ວັນພຸດ','ວັນພະຫັດ','ວັນສຸກ','ວັນເສົາ'],['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'])
// the date as a poster: small line, big line, small line
function big15(e){
 const [A,B]=[e.a,e.b].map(x=>[+x.slice(8),+x.slice(5,7)-1]),m=x=>lo9(months9[x])
 if(e.l)return ['',lo9(e.l),'',1]
 if(e.a!==e.b&&e.a<=today9)return [t('ຮອດ','Until'),B[0],m(B[1])]
 if(A[1]!==B[1])return ['',date9(e),'',1]
 return e.a===e.b?['',A[0],m(A[1])+(e.s===2?'':', '+days15()[new Date(e.a).getUTCDay()])]:['',A[0]+'–'+B[0],m(A[1])]
}
function soon15(e){
 const n=Math.round((Date.parse(e.a)-Date.parse(today9))/864e5)
 if(e.s===3)return e.a<=today9?t('ຊ່ວງນີ້','Around now'):''
 return n<=0?t('ດຽວນີ້','On now'):n===1?t('ມື້ອື່ນ','Tomorrow'):n<=45?t('ອີກ '+n+' ມື້','In '+n+' days'):''
}
const inMonth15=(e,m)=>e.a.slice(0,7)<=m&&e.b.slice(0,7)>=m
function eventList9(){
 const lim=addDays9(today9,30),l=next9().filter(e=>(kind9==='all'||e.k===kind9)&&(when9==='30'?e.a<=lim:when9==='all'||inMonth15(e,when9)))
 return l.map(e=>{const [x,y,z,long]=big15(e),q=soon15(e),A=art15[e.g]
  return `<li><div class="art15${A[2]?' dark':''}" style="background:${A[0]}">${pic15(e.g)}${q?`<em>${q}</em>`:''}<time class="${long?'long':''}">${x?`<small>${x}</small>`:''}<b>${y}</b>${z?`<small>${z}</small>`:''}</time></div><h3>${lo9(e.n)}</h3><p>${lo9(e.w)}. <span>${P[e.p][+en]}</span></p><div class="act15"><i class="s${e.s}">${st9()[e.s]}</i><button onclick="show9(${e.p})">${t('ແຜນທີ່','Map')}</button><a target="_blank" rel="noopener" href="${e.u}">${t('ອ່ານຕໍ່','Read more')}</a>${e.k2?`<a class="tk18" target="_blank" rel="noopener" href="${EW}event/${e.k2}">${t('ຊື້ປີ້ຢູ່ ewent.la','Tickets on ewent.la')}</a>`:''}</div></li>`}).join('')||`<li class="none9">${t('ຊ່ວງນີ້ຍັງງຽບຢູ່. ລອງເລືອກເດືອນອື່ນ ຫຼື ກົດ “ທັງໝົດ” ເບິ່ງ.','It’s quiet around then. Try another month, or tap “Everything”.')}</li>`
}
function show9(i){visit('map','layer=events&'+at(i))}
function drawEvents9(){
 if(!$('#events'))return
 const y=+today9.slice(0,4),m0=+today9.slice(5,7)-1,ms=[...Array(12)].map((_,k)=>{const n=m0+k;return (y+Math.floor(n/12))+'-'+String(n%12+1).padStart(2,'0')}).filter(m=>events9.some(e=>e.b>=today9&&inMonth15(e,m)))
 const n=f=>next9().filter(e=>(kind9==='all'||e.k===kind9)&&f(e)).length,lim=addDays9(today9,30),x=$('.mon15')?.scrollLeft||0
 $('#events').innerHTML=`<div class="mon15" role="group" aria-label="${t('ຊ່ວງເວລາ','Dates')}">${[['30',t('30 ມື້ຂ້າງໜ້າ','Next 30 days'),n(e=>e.a<=lim)],...ms.map(m=>[m,lo9(months9[+m.slice(5)-1]),n(e=>inMonth15(e,m))]),['all',t('ທັງປີ','All year'),n(()=>true)]].map(([k,a,c])=>`<button aria-pressed="${when9===k}" ${c?'':'class="nil"'} onclick="when9='${k}';drawEvents9()"><b>${a}</b><small>${t(c+' ງານ',c===1?'1 event':c+' events')}</small></button>`).join('')}</div><div class="pick9">${kinds9.map(([k,n])=>`<button class="gbtn" aria-pressed="${kind9===k}" onclick="kind9='${k}';drawEvents9()">${lo9(n)}</button>`).join('')}</div><ol class="ev15">${eventList9()}</ol><aside class="ew18">${pic16('pass')}<div><b>${t('ຫາງານ ແລະ ຊື້ປີ້ຢູ່ ewent.la','Find events and tickets on ewent.la')}</b><p>${t('ເວັບຂາຍປີ້ງານໃນລາວ: ດົນຕີ, ແລ່ນ, ສຳມະນາ. ເຮົາແນະນຳເຊີຍໆ ບໍ່ໄດ້ຂາຍປີ້ ແລະ ບໍ່ໄດ້ຄ່ານາຍໜ້າ.','A Lao ticketing site for music, runs and talks. We only point you there: we sell no tickets and earn no commission.')}</p></div><a class="btn" target="_blank" rel="noopener" href="${EW}">${t('ເປີດ ewent.la','Open ewent.la')}</a></aside><p class="src7">${t('ເຮົາກວດລາຍການນີ້ວັນທີ 1 ມັງກອນ 2027. ບຸນທີ່ຂຽນ “ວັນປະມານ” ນັບຕາມດວງຈັນ ອາດເລື່ອນໄດ້ມື້ສອງມື້. ຖາມຜູ້ຈັດກ່ອນອອກເດີນທາງເດີ້.','We checked this list on 1 Jan 2027. “Date may move” means it follows the moon and can shift a day or two. Check with the organiser before you set off.')} <a target="_blank" rel="noopener" href="${VON}">VientianeON</a>, <a target="_blank" rel="noopener" href="https://events.laosway.com/en/events">Laosway Events</a>, <a target="_blank" rel="noopener" href="${ARC}">Asia Run Calendar</a>, <a target="_blank" rel="noopener" href="${EW}">ewent.la</a></p>`
 $('.mon15').scrollLeft=x
}
// the next seven days as one picture: a bar runs across the days a meetup happens on
const tint18={go:'#bfe0c4',eat:'#f5cda8',fun:'#f5c6cb',play:'#d3cdec',buy:'#f6d97a',talk:'#bfd7f0'}
const dayOf18=o=>(new Date(today9).getUTCDay()+o)%7
function pickDay18(day,k){
 day9=day;drawAbroad9();$(`#abroad .hd18 [data-d="${day}"]`)?.focus({preventScroll:true})
 const c=k>=0&&$('#m18-'+k);if(c){c.classList.add('lit18');c.scrollIntoView({block:'nearest'})}
}
function calendar18(){
 const o7=[0,1,2,3,4,5,6],names=t(['ອາທິດ','ຈັນ','ອັງຄານ','ພຸດ','ພະຫັດ','ສຸກ','ເສົາ'],['Sun','Mon','Tue','Wed','Thu','Fri','Sat']),runs=[[],[],[]]
 week9.forEach((x,k)=>{const on=o7.map(o=>x.d.includes(dayOf18(o))&&(!x.f||addDays9(today9,o)>=x.f)),h=+key9(x).slice(0,2);for(let o=0;o<7;o++)if(on[o]){let n=1;while(on[o+n])n++;runs[h<12?0:h<17?1:2].push({x,k,o,n});o+=n}})
 const at18=o7.find(o=>dayOf18(o)===day9)
 const bar=({x,k,o,n})=>{const d=at18>=o&&at18<o+n?day9:dayOf18(o);return `<button class="bar18 ${n>2?'w3':n>1?'w2':'w1'}" style="grid-column:${o+1}/span ${n};--k:${tint18[x.v]}" aria-label="${esc(time9(x)+' '+lo9(x.n)+', '+lo9(x.w))}" onclick="pickDay18(${d},${k})">${pic16(x.i)}<time>${time9(x)}</time><b>${lo9(x.n)}</b>${n>2?`<small>${lo9(x.w)}</small>`:''}</button>`}
 return `<div class="cal18" style="--at:${at18}"><div class="hd18" role="group" aria-label="${t('ເລືອກວັນ','Choose a day')}">${o7.map(o=>`<button data-d="${dayOf18(o)}" aria-pressed="${o===at18}" onclick="pickDay18(${dayOf18(o)})"><small>${o?names[dayOf18(o)]:t('ມື້ນີ້','Today')}</small><b>${+addDays9(today9,o).slice(8)}</b></button>`).join('')}</div>
${runs.map((r,j)=>r.length?`<div class="part18"><p>${[t('ເຊົ້າ','Morning'),t('ບ່າຍ','Afternoon'),t('ແລງ','Evening')][j]}</p><div>${r.sort((a,b)=>b.n-a.n||(key9(a.x)<key9(b.x)?-1:1)).map(bar).join('')}</div></div>`:'').join('')}</div>`
}
function drawAbroad9(){
 if(!$('#abroad'))return
 const o=[0,1,2,3,4,5,6].find(o=>dayOf18(o)===day9),date=addDays9(today9,o),list=on9(day9,date),n=list.length
 $('#abroad').innerHTML=`<h2 class="big15">${t('7 ມື້ນີ້ ໄປພົບໝູ່ໃສໄດ້?','Where to meet people in the next 7 days')}</h2><p class="sub18">${t('ແຕະວັນ ຫຼື ຮູບ ເພື່ອເບິ່ງບ່ອນ ແລະ ໂມງ.','Tap a day or a picture to see the place and time.')}</p>${calendar18()}
<h2 class="when18">${o?days15()[day9]:t('ມື້ນີ້','Today')} ${+date.slice(8)} ${lo9(months9[+date.slice(5,7)-1])}${t(' ໄປໄດ້ '+n+' ບ່ອນ',n===1?', 1 place to go':', '+n+' places to go')}</h2>
<ul class="day18">${list.map(x=>`<li id="m18-${week9.indexOf(x)}" style="--k:${tint18[x.v]}">${pic16(x.i)}<div><time>${time9(x)}</time><b>${lo9(x.n)}</b><p>${lo9(x.w)}</p>${x.c?'':`<em>${t('ຖາມເຂົາກ່ອນໄປ','Ask before you go')}</em>`}<a target="_blank" rel="noopener" href="${x.u}">${t('ລາຍລະອຽດ','Details')}</a></div></li>`).join('')}</ul>
<div class="duo18">${pic16('people')}<p><b>${t('ບໍ່ຢາກໄປຄົນດຽວບໍ?','Rather not go alone?')}</b>${t('ຂຽນບອກໃນກະດານລົມ ໃຫ້ຄົນອື່ນໄປນຳ.','Post on the board and see who wants to join.')}</p><button class="btn" onclick="ask(13,null,4)">${t('ຊອກໝູ່ໄປນຳກັນ','Find someone to go with')}</button></div>
<h2 class="big15">${t('ຢາກເຂົ້າກຸ່ມບໍ?','Want to join a group?')}</h2><div class="pick9">${[['all',t('ທັງໝົດ','All')],['meet',t('ພົບໝູ່','Meet people')],['sport',t('ກິລາ','Sport')],['learn',t('ພາສາ','Languages')]].map(([k,n])=>`<button class="gbtn" data-g="${k}" aria-pressed="${group9===k}" onclick="group9='${k}';drawAbroad9();$('#abroad [data-g=${k}]').focus({preventScroll:true})">${n}</button>`).join('')}</div>
<ul class="grp18">${groups9.filter(g=>group9==='all'||g.g===group9).map(g=>`<li><a target="_blank" rel="noopener" href="${g.u}"><i style="background:${tint18[{meet:'eat',sport:'go',learn:'talk'}[g.g]]}">${pic16(g.i)}</i><b>${g.n}</b><span>${lo9(g.t)}</span><small>${g.y?t('ຂໍ້ມູນຂອງ ','Info from ')+g.y:t('ບໍ່ຮູ້ວ່າຂໍ້ມູນໃໝ່ສ່ຳໃດ, ຖາມກ່ອນໄປ','We don’t know how recent this is, so ask first')}</small></a></li>`).join('')}</ul>
<h2 class="big15">${t('ຫາກໍມາຮອດບໍ?','Just landed?')}</h2><div class="new18">${[["guide7(2,cur)",'before',t('ວີຊາ ແລະ ດ່ານ','Visas and borders'),t('ຢູ່ໄດ້ຈັກມື້ ແລະ ຕື່ມຟອມໃດ','How long you can stay, which form to fill in')],["guide7(4,cur)",'travel',t('ລົດໄຟ, ລົດເມ, ເຮືອ','Trains, buses, boats'),t('ເວລາ ແລະ ຄ່າປີ້','Times and fares')],["phrases()",'phrases',t('ເວົ້າລາວຄຳທຳອິດ','First words in Lao'),t('ທັກທາຍ, ຂອບໃຈ, ຖາມລາຄາ','Greetings, thanks, asking prices')],["guide7(3,cur)",'culture',t('ເຮັດແນວໃດໃຫ້ງາມ','Good manners'),t('ເຂົ້າວັດ ແລະ ຕັກບາດ','Temples and the alms round')]].map(([f,k,a,b])=>`<button onclick="${f}">${pic16(k)}<b>${a}</b><small>${b}</small></button>`).join('')}</div>`
}
function sections9(){drawEvents9();drawAbroad9()}
// the province list shows a name only while that province is open
function name9(){if(has3d&&$('#ui9 select'))$('#ui9 select').value=$('#land').classList.contains('open')?cur:''}
