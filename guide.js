// painamlao travel guide. Prices, times and dates were checked on 31 Dec 2026.
// Text pairs are [Lao, English]. Province numbers follow the P list in index.html.
const CHECKED7=['ກວດຂໍ້ມູນ 31 ທັນວາ 2026','Checked 31 Dec 2026']

/* ---------- Trains (Lao time, timetable from 1 Dec 2026) ---------- */
const stations7=[['ວຽງຈັນ','Vientiane'],['ວັງວຽງ','Vang Vieng'],['ຫຼວງພະບາງ','Luang Prabang'],['ເມືອງໄຊ','Muang Xay'],['ນາເຕີຍ','Na Teuy'],['ບໍ່ເຕ່ນ','Boten']]
const north7=[['D88','08:00','08:52','09:46','10:41','','11:15'],['V160','08:25','09:44','11:09','12:23','13:10','13:24'],['C92','09:20','10:12','11:38','','',''],['D84','11:25','12:17','13:11','','','14:31'],['C82','12:54','14:08','15:14','16:06','16:36','17:02'],['C96','14:05','15:08','16:48','17:50','18:20','18:35'],['C86','15:15','16:26','17:26','','','']]
const south7=[['C95','11:47','10:42','09:48','08:41','08:09','08:00'],['C91','14:31','13:34','12:28','','',''],['D87','16:44','15:52','14:58','','','13:27'],['V159','19:25','18:06','16:31','','','14:10'],['D83','19:59','19:06','18:11','','','16:44'],['C85','20:28','19:31','18:35','','',''],['C81','21:20','20:16','19:20','','17:41','17:32']]
// from-to: [2nd class, 1st class, ordinary seat], thousand kip, August 2026 chart
const fares7={'0-1':[200,319,144],'0-2':[385,609,273],'0-3':[543,861,385],'0-4':[627,1001,449],'0-5':[648,1029,463],'1-2':[189,301,137],'1-5':[452,721,326],'2-3':[165,259,119],'2-4':[252,399,182],'2-5':[270,427,193]}
let from7=0,to7=2,stay7=0

/* ---------- Routes ---------- */
const routes7=[
{name:['3 ມື້','3 days'],title:['ຫຼວງພະບາງ: ເມືອງມໍລະດົກ ແລະ ບ້ານຫັດຖະກຳ','Luang Prabang: heritage town and craft villages'],stops:[
 ['1',8,['ວັດຊຽງທອງ, ຂຶ້ນພູສີຍາມແລງ ແລະ ຕະຫຼາດກາງຄືນ','Wat Xieng Thong, Phousi at sunset and the night market'],['ລົດໄຟ C92 ວຽງຈັນ 09:20 ຮອດ 11:38','Train C92 from Vientiane 09:20, arrives 11:38']],
 ['2',8,['ເຊົ້າ: ວັດ ແລະ ເຄື່ອງປັ້ນຢູ່ຈອມເພັດ. ບ່າຍ: ຕາດກວາງຊີ','Morning: temples and pottery in Chomphet. Afternoon: Kuang Si Falls'],['ເຮືອຂ້າມຂອງ · ລົດລວມໄປກັບກວາງຊີ ປະມານ 90,000 ₭ (2025)','Mekong ferry · shared van to Kuang Si, about 90,000 ₭ return (2025)']],
 ['3',8,['ຫໍຄຳ, ບ້ານຊ່າງໄຫ ແລະ ຖ້ຳປາກອູ','Royal Palace Museum, Ban Xang Hai and Pak Ou Caves'],['ເຮືອລວມໄປປາກອູ · ລົດໄຟ C85 18:35 ຮອດວຽງຈັນ 20:28','Shared boat to Pak Ou · train C85 18:35, Vientiane 20:28']]]},
{name:['5 ມື້','5 days'],title:['ວຽງຈັນ, ວັງວຽງ, ຫຼວງພະບາງ ດ້ວຍລົດໄຟ','Vientiane, Vang Vieng and Luang Prabang by train'],stops:[
 ['1',13,['ທາດຫຼວງ (ພັກວັນຈັນ), ວັດສີສະເກດ ແລະ ຫໍພະແກ້ວ','That Luang (closed Mondays), Wat Sisaket and Ho Phra Keo'],['ລົດເມ ຫຼື ແອັບ LOCA','City bus or the LOCA app']],
 ['2',14,['ຖ້ຳ ແລະ ບ້ານອ້ອມວັງວຽງ ດ້ວຍລົດຖີບ','Caves and villages around Vang Vieng by bicycle'],['ລົດໄຟ C92 09:20 ຮອດ 10:12 · ລົດຕູ້ເຂົ້າເມືອງ 40,000 ₭','Train C92 09:20, arrives 10:12 · minivan to town 40,000 ₭']],
 ['3',8,['ເຊົ້າຢູ່ນ້ຳຊອງ. ແລງຍ່າງຕະຫຼາດກາງຄືນຫຼວງພະບາງ','Morning on the Nam Song. Evening at Luang Prabang night market'],['ລົດໄຟ C86 16:26 ຮອດ 17:26','Train C86 16:26, arrives 17:26']],
 ['4',8,['ວັດໃນເມືອງເກົ່າ, ຫໍພິພິທະພັນ TAEC (ພັກວັນຈັນ) ແລະ ຕາດກວາງຊີ','Old-town temples, TAEC museum (closed Mondays) and Kuang Si Falls'],['ລົດລວມໄປກັບກວາງຊີ ປະມານ 90,000 ₭ (2025)','Shared van to Kuang Si, about 90,000 ₭ return (2025)']],
 ['5',8,['ຫໍຄຳ ແລະ ບ້ານເຈ້ຍສາຊ້າງຄ້ອງ','Royal Palace Museum and the paper makers of Ban Xang Khong'],['ລົດໄຟ C85 18:35 ຮອດວຽງຈັນ 20:28 ຫຼື ບິນອອກ','Train C85 18:35, Vientiane 20:28, or fly out']]]},
{name:['7 ມື້ · ໃຕ້','7 days · South'],title:['ຈຳປາສັກ, ສີພັນດອນ ແລະ ພູພຽງບໍລະເວນ','Champasak, the 4,000 Islands and the Bolaven Plateau'],stops:[
 ['1',4,['ວັດຫຼວງ ແລະ ຕະຫຼາດດາວເຮືອງ ໃນປາກເຊ','Wat Luang and Dao Heuang Market in Pakse'],['ບິນວຽງຈັນ–ປາກເຊ ປະມານ 1 ຊົ່ວໂມງ 35 ນາທີ','Fly Vientiane–Pakse, about 1 h 35 min']],
 ['2',4,['ວັດພູ ແລະ ເມືອງຈຳປາສັກ','Vat Phou and Champasak town'],['ລົດຕູ້ ປະມານ 2 ຊົ່ວໂມງ','Minivan, about 2 hours']],
 ['3–4',4,['ດອນຄອນ ແລະ ຕາດຄອນພະເພັງ','Don Khone and Khone Phapheng Falls'],['ລົດເມ ແລະ ເຮືອຈາກປາກເຊ 3.5–4 ຊົ່ວໂມງ, 190,000 ₭','Bus and boat from Pakse, 3.5–4 hours, 190,000 ₭']],
 ['5',4,['ບ້ານສະພາຍ ແລະ ດອນໂຄ ເບິ່ງການຕ່ຳຫູກ','Weaving at Ban Saphai and Don Kho'],['ກັບປາກເຊ 3.5–4 ຊົ່ວໂມງ','Return to Pakse, 3.5–4 hours']],
 ['6',11,['ຕາດເລາະ, ກາເຟ ແລະ ຜ້າກະຕູ','Tad Lo, coffee and Katu weaving'],['ລົດເມ 2–3 ຊົ່ວໂມງ, ປະມານ 175,000 ₭','Bus 2–3 hours, about 175,000 ₭']],
 ['7',4,['ກັບປາກເຊ ແລະ ບິນກັບວຽງຈັນ','Return to Pakse and fly to Vientiane'],['ເຜື່ອເວລາລົດເມກ່ອນຖ້ຽວບິນ','Leave a buffer between the bus and your flight']]]},
{name:['14 ມື້','14 days'],title:['ແຕ່ເໜືອຮອດໃຕ້','North to south'],stops:[
 ['1–2',13,['ວັດ, ຫໍພິພິທະພັນ ແລະ ຕະຫຼາດໃນວຽງຈັນ','Temples, museums and markets in Vientiane'],['ລົດເມ ຫຼື ແອັບ LOCA','City bus or the LOCA app']],
 ['3',14,['ວັງວຽງ ແລະ ນ້ຳຊອງ','Vang Vieng and the Nam Song'],['ລົດໄຟ C92 09:20 ຮອດ 10:12','Train C92 09:20, arrives 10:12']],
 ['4–7',8,['ເມືອງເກົ່າ, ບ້ານຫັດຖະກຳ ແລະ ກວາງຊີ','Old town, craft villages and Kuang Si'],['ລົດໄຟ C86 16:26 ຮອດ 17:26','Train C86 16:26, arrives 17:26']],
 ['8',13,['ກັບມານອນວຽງຈັນ','Overnight in Vientiane'],['ລົດໄຟຈາກຫຼວງພະບາງ','Train from Luang Prabang']],
 ['9–10',6,['ເມືອງເກົ່າທ່າແຂກ, ພະທາດສີໂຄດຕະບອງ ແລະ ຖ້ຳພະ','Thakhek old town, That Sikhottabong and Tham Pha'],['ລົດເມ 7–9 ຊົ່ວໂມງ, 250,000–300,000 ₭','Bus 7–9 hours, 250,000–300,000 ₭']],
 ['11–12',4,['ປາກເຊ, ວັດພູ ແລະ ເມືອງຈຳປາສັກ','Pakse, Vat Phou and Champasak town'],['ລົດເມຈາກທ່າແຂກ 6–7.5 ຊົ່ວໂມງ','Bus from Thakhek, 6–7.5 hours']],
 ['13',4,['ພູພຽງບໍລະເວນ ຫຼື ດອນໂຄ','Bolaven Plateau or Don Kho'],['ທົວມື້ດຽວ ຫຼື ລົດຈັກ','Day tour or motorbike']],
 ['14',13,['ບິນກັບວຽງຈັນ','Fly to Vientiane'],['ປະມານ 1 ຊົ່ວໂມງ 35 ນາທີ','About 1 h 35 min']]]}
]

/* ---------- Stays: USD per night, listings seen 26–31 Dec 2026 ---------- */
const HC7='https://www.hotelscombined.com/Place/'
const stays7=[
{p:8,n:['ຫຼວງພະບາງ','Luang Prabang'],q:'Luang Prabang',u:HC7+'Luang_Prabang.htm',tip:['ເມືອງເກົ່າຍ່າງໄປວັດ ແລະ ຕະຫຼາດໄດ້. ແຄມນ້ຳຄານງຽບກວ່າ.','Stay in the old town to walk to temples and markets. The Nam Khan side is quieter.'],h:[['Rattana Guesthouse',19],['Villa Champa',25],['Merry Riverside',30],['Sada Hotel',53],['Thongbay Guesthouse',63],['Villa Santi',99],['Victoria Xiengthong Palace',112],['Le Sen Boutique',159],['3 Nagas',187],['Amantaka',1383]],x:['Sofitel Luang Prabang ປິດສ້ອມແປງ. ກຳນົດເປີດຄືນ 15 ກຸມພາ 2027.','Sofitel Luang Prabang is closed for works. Reopening is planned for 15 Feb 2027.']},
{p:13,n:['ວຽງຈັນ','Vientiane'],q:'Vientiane',u:HC7+'Vientiane.htm',tip:['ມາຄັ້ງທຳອິດ ພັກແຖວແຄມຂອງ ຫຼື ນ້ຳພຸ.','First visit? Stay near the Mekong promenade or Nam Phou fountain.'],h:[['Mixay Paradise',11],['Mixok Guesthouse',18],['Family Boutique',28],['ibis Vientiane Nam Phu',49],['Lao Plaza',58],['La Seine Boutique',63],['Salana Boutique',68],['Crowne Plaza',84],['Settha Palace',85]]},
{p:14,n:['ວັງວຽງ','Vang Vieng'],q:'Vang Vieng',u:HC7+'Vang_Vieng.htm',tip:['ແຄມນ້ຳຊອງເຫັນວິວພູ. ໃຈກາງເມືອງສະດວກຕໍ່ລົດ.','The riverside has mountain views. The centre is handier for transfers.'],h:[['Camellia',19],['Golden Lotus',23],['Grand Riverside',28],['Vansana',39],['Silver Naga',42],['Amari',76],['Inthira',77],['Riverside Boutique',136]]},
{p:4,n:['ປາກເຊ','Pakse'],q:'Pakse',u:HC7+'Pakse.htm',tip:['ເປັນຖານໄປວັດພູ, ບໍລະເວນ ແລະ ສີພັນດອນ. ຢາກເບິ່ງວັດພູແຕ່ເຊົ້າ ພັກເມືອງຈຳປາສັກ.','A base for Vat Phou, Bolaven and the islands. For an early start at Vat Phou, sleep in Champasak town.'],h:[['Lankham',14],['Residence Sisouk',34],['Arawan Riverside',36],['Le Jardin',44],['Athena',45],['Champasak Grand',55]]},
{p:6,n:['ທ່າແຂກ','Thakhek'],q:'Thakhek',u:HC7+'Thakhek.htm',tip:['ພັກເມືອງເກົ່າແຄມຂອງກ່ອນ ແລະ ຫຼັງຂັບຮອບຖ້ຳ.','Stay in the riverside old town before and after the cave loop.'],h:[['Mekong Hotel',17],['Inthira',33]]},
{p:12,n:['ສະຫວັນນະເຂດ','Savannakhet'],q:'Savannakhet',u:HC7+'Savannakhet.htm',tip:['ເມືອງເກົ່າຍ່າງຫຼິ້ນໄດ້. ໃກ້ຂົວ 2 ສະດວກໄປມຸກດາຫານ.','The old town is walkable. Near Bridge 2 is handy for Mukdahan.'],h:[["Pilgrim's Kitchen & Inn",17],['Savan Resorts',27],['Daosavanh Resort',37]]},
{p:17,n:['ໂພນສະຫວັນ','Phonsavan'],q:'Phonsavan',u:HC7+'Phonsavan.htm',tip:['ຖານໄປທົ່ງໄຫຫີນ. ກາງຄືນໜາວໃນເດືອນທັນວາ–ມັງກອນ ຖາມຫາຜ້າຫົ່ມເພີ່ມ.','The base for the Plain of Jars. Nights are cold in December and January, so ask for extra blankets.'],h:[['Anoulack Khen Lao',26],['Coecco',31],['Vansana Plain of Jars',34]]},
{p:7,n:['ຫຼວງນ້ຳທາ','Luang Namtha'],q:'Luang Namtha',u:'https://www.kayak.com/Luang-Namtha-Hotels.53357.hotel.ksp',tip:['ພັກໃນຕົວເມືອງເພື່ອທຽບທົວປ່ານ້ຳຫ້າ.','Stay in town to compare Nam Ha trekking operators.'],h:[['Zuela Guesthouse',12],['Vila Smile',15],['Thoulasith',27],['Manythip',28],['Pou Villa',101]]}
]

/* ---------- Festivals 2027: [last day, date label, name, province, status, note] ---------- */
// status: 0 fixed, 1 announced by organisers, 2 estimate, 3 set by each village
const fest7=[
['2027-01-31',['ທັນວາ–ມັງກອນ','Dec–Jan'],['ບຸນກິນຈຽງຊົນເຜົ່າມົ້ງ','Hmong New Year'],17,3,['ໂຍນໝາກຄອນ, ຊຸດປະຈຳເຜົ່າ ແລະ ດົນຕີ','Ball-tossing, traditional dress and music']],
['2027-02-16',['8–16 ກຸມພາ','8–16 Feb'],['ບຸນຊ້າງ','Elephant Festival'],0,1,['ຜູ້ຈັດແຈ້ງວ່າຈະມີຊ້າງ 51 ໂຕ','Organisers expect 51 elephants']],
['2027-02-21',['19–21 ກຸມພາ','19–21 Feb'],['ບຸນວັດພູ','Vat Phou Festival'],4,2,['ສິ້ນສຸດວັນເພັງເດືອນສາມ','Ends on the full moon of the third lunar month']],
['2027-04-16',['14–16 ເມສາ','14–16 Apr'],['ບຸນປີໃໝ່ລາວ','Pi Mai, Lao New Year'],8,0,['ສົງພະ ແລະ ກໍ່ພະທາດຊາຍ. ຈອງທີ່ພັກລ່ວງໜ້າ','Buddha bathing and sand stupas. Book rooms early']],
['2027-06-30',['ພຶດສະພາ–ມິຖຸນາ','May–Jun'],['ບຸນບັ້ງໄຟ','Boun Bang Fai, rocket festival'],14,3,['ຂໍຝົນກ່ອນລົງນາ','Calling the rain before rice planting']],
['2027-07-18',['18 ກໍລະກົດ','18 Jul'],['ບຸນເຂົ້າພັນສາ','Boun Khao Phansa'],13,2,['ເລີ່ມຈຳພັນສາ 3 ເດືອນ','Start of the three-month Buddhist retreat']],
['2027-08-31',['31 ສິງຫາ','31 Aug'],['ບຸນຫໍ່ເຂົ້າປະດັບດິນ ແລະ ຊ່ວງເຮືອນ້ຳຄານ','Khao Padap Din and Nam Khan boat races'],8,2,['ອຸທິດໃຫ້ຜູ້ລ່ວງລັບ','Offerings for ancestors']],
['2027-10-15',['15 ຕຸລາ','15 Oct'],['ອອກພັນສາ ແລະ ໄຫຼເຮືອໄຟ','Ok Phansa and Lai Heua Fai'],8,2,['ເຮືອໄຟ ແລະ ໂຄມຕາມແມ່ນ້ຳ','Illuminated boats on the river']],
['2027-10-16',['16 ຕຸລາ','16 Oct'],['ບຸນຊ່ວງເຮືອວຽງຈັນ','Vientiane Boat Racing Festival'],13,2,['ແຄມຂອງຄົນຫຼາຍ ຄວນໄປແຕ່ເຊົ້າ','The riverside gets crowded, so arrive early']],
['2027-11-13',['13 ພະຈິກ','13 Nov'],['ບຸນທາດຫຼວງ','That Luang Festival'],13,2,['ແຫ່ປາສາດເຜິ້ງ ແລະ ຕັກບາດໃຫຍ່','Wax castle procession and mass almsgiving']]
]

const intro10=[['ໄປແຂວງນີ້ ເຮັດຫຍັງດີ? ເລີ່ມຈາກນີ້ເລີຍ.','What to do in this province. Start here.'],['ເລືອກຕາມຈຳນວນມື້ທີ່ເຈົ້າມີ. ທຸກແຜນບອກລົດ ແລະ ເວລາໃຫ້ແລ້ວ.','Choose by how many days you have. Each plan includes the transport and times.'],['ອ່ານໜ້ານີ້ໜ້າດຽວ ກໍພ້ອມອອກເດີນທາງ.','Read this one page and you’re ready to go.'],['ຮູ້ໄວ້ໜ້ອຍໜຶ່ງ ຄົນລາວຈະຍິ້ມໃຫ້ເຈົ້າຫຼາຍຂຶ້ນ.','Know a little and you’ll get a lot of smiles.'],['ເລືອກຕົ້ນທາງ ແລະ ປາຍທາງ ແລ້ວເບິ່ງເວລາກັບລາຄາ.','Pick where from and where to, then see times and fares.'],['ທຸກລາຄາເປັນໂດລາຕໍ່ຄືນ. ເລືອກຕາມງົບຂອງເຈົ້າ.','All prices are US dollars per night. Pick what suits your budget.'],['ຫິວບໍ? ນີ້ແມ່ນອາຫານທີ່ຄວນລອງກ່ອນກັບບ້ານ.','Hungry? Try these before you go home.'],['ເວົ້າຜິດກໍບໍ່ເປັນຫຍັງ. ຄົນລາວມັກທີ່ເຈົ້າລອງເວົ້າ.','Mistakes are fine. People love that you try.'],['ເບິ່ງລາຄາ ແລະ ໂມງກ່ອນອອກຈາກທີ່ພັກ.','Check the price and hours before you leave your hotel.']]
const slugs7=['local','routes','before','culture','travel','stays','food','phrases','fees']
function guide7(k=0,i=cur,r=0,focus=false){
const order=[0,1,4,5,8,6,3,7,2],slug=slugs7
const labels=t(['ທ້ອງຖິ່ນ','ແຜນທ່ຽວ','ກ່ອນໄປ','ວັດທະນະທຳ','ການເດີນທາງ','ທີ່ພັກ','ອາຫານ','ຄຳລາວ','ຄ່າເຂົ້າຊົມ'],['Local tips','Routes','Before you go','Culture','Getting around','Stays','Food','Lao phrases','Fees and hours'])
const L=x=>x[+en]
const btn=(a,f,on=false)=>'<button class="gbtn" aria-pressed="'+on+'" onclick="'+f+'">'+a+'</button>'
const link=(a,u)=>'<a target="_blank" rel="noopener" href="'+u+'">'+a+' ↗</a>'
const block=(title,body,ic)=>'<div class="gb16">'+pic16(ic)+'<div><b>'+title+'</b><p>'+body+'</p></div></div>'
const more=(title,body,open=false,ic='ask')=>'<details class="more7 m16"'+(open?' open':'')+'><summary>'+pic16(ic)+'<span>'+title+'</span></summary><div>'+body+'</div></details>'
const src=x=>'<small class="src7">'+x+'</small>'
if(page!=='guide')return visit('guide',at(i)+(k===4?'&from='+from7+'&to='+to7:''),'#'+slug[k]+(k===1&&r?'/'+r:''))
cur=i;save('cur',i)
let h='<div class="g7"><div class="tabs7 top7">'+order.map(j=>btn(pic16(slug[j])+labels[j],'guide7('+j+','+i+',0,true)',k===j)).join('')+'</div>'
if(k===0){
 h+='<div class="hero16"><i><u style="background:'+pic9(i)+'"></u></i><select aria-label="Province" onchange="guide7(0,+this.value)">'+P.map((p,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+p[+en]+'</option>').join('')+'</select></div>'
 h+=block(t('ຖ້າເຮັດໄດ້ຢ່າງດຽວ','If you do one thing'),notes7[i][+en],'local')
 h+=i===15?link(t('ຄຳເຕືອນ','Travel advisory'),'https://www.gov.uk/foreign-travel-advice/laos/regional-risks'):block(t('ການເດີນທາງ','Getting around'),P[i][8+Number(en)],'tuk')
 const f=fest7.filter(x=>x[3]===i&&new Date(x[0]+'T23:59')>=new Date())[0]
 if(f)h+=block(t('ບຸນຕໍ່ໄປ','Next festival'),L(f[2])+', '+L(f[1])+(f[4]>1?t(' (ປະມານ)',' (roughly)'):''),'culture')
 h+='<div class="tabs7">'+btn(t('ກິດຈະກຳ','Must-dos')+' →','quests('+i+')',true)+(i===15?'':btn(t('ທີ່ພັກ','Stays'),'jump('+i+',1)')+btn(t('ລອງຄິດງົບ','Work out my budget'),'jump('+i+',2)'))+'</div>'
}
if(k===1){
 const R=routes7[r]||routes7[0]
 h+='<div class="days16">'+routes7.map((x,j)=>{const m=L(x.name).match(/^(\d+)\s*(.*)$/);return '<button aria-pressed="'+(R===x)+'" onclick="guide7(1,'+i+','+j+')"><b>'+m[1]+'</b><span>'+m[2].replace(' · ',', ')+'</span></button>'}).join('')+'</div><div class="plan16"><div>'+map16(R)+'</div><div><h3>'+L(R.title)+'</h3><ol class="line16">'
 R.stops.forEach(([day,j,what,how],n)=>{h+='<li>'+pic16(stop16[routes7.indexOf(R)][n],'c'+n%5)+'<div><small>'+t('ມື້ທີ ','Day ')+day+', '+P[j][+en]+'</small><b>'+L(what)+'</b><span>'+pic16(mode16(how[1]))+L(how)+'</span><button onclick="quests('+j+')">'+t('ເບິ່ງກິດຈະກຳ','See must-dos')+'</button></div></li>'})
 h+='</ol></div></div>'+src(t('ເຮົາຈັດແຜນນີ້ຈາກຕາຕະລາງລົດ. ປັບຕາມໃຈໄດ້ ແລະ ກວດເວລາກັບລາຄາກ່ອນຈອງເດີ້.','We built these from real timetables. Change them as you like, and check times and prices before you book.')+' '+L(CHECKED7))
}
if(k===4){
 h+=rail16()
 if(from7===to7)h+='<p class="note">'+t('ເລືອກສອງສະຖານີທີ່ບໍ່ຄືກັນເດີ້.','Pick two different stations.')+'</p>'
 else{
  const mins=x=>+x.slice(0,2)*60+ +x.slice(3),list=(from7<to7?north7:south7).filter(x=>x[from7+1]&&x[to7+1]).map(x=>({n:x[0],a:x[from7+1],b:x[to7+1],m:mins(x[to7+1])-mins(x[from7+1])})).sort((x,y)=>mins(x.a)-mins(y.a))
  const f=fares7[Math.min(from7,to7)+'-'+Math.max(from7,to7)],kip=x=>(x*1000).toLocaleString('en-US')+' ₭',best=Math.min(...list.map(x=>x.m)),cheap=f&&list.some(x=>x.n[0]==='V')
  h+='<ul class="tick16">'+list.map(x=>{const k=x.n[0],m=x.m;return '<li class="t'+k+'"><div class="go16"><b>'+x.a+'</b><span>'+(m>=60?Math.floor(m/60)+t(' ຊມ ',' h '):'')+(m%60?m%60+t(' ນາທີ',' min'):'')+'</span><b>'+x.b+'</b></div><div class="for16"><small>'+(k==='V'?t('ລົດທຳມະດາ','Ordinary'):k==='D'?t('ລົດໄວສາຍສາກົນ','International'):t('ລົດໄວ','Fast'))+' '+x.n+'</small>'+(m===best?'<em>'+t('ໄວສຸດ','Fastest')+'</em>':'')+(cheap&&k==='V'?'<em>'+t('ຖືກສຸດ','Cheapest')+'</em>':'')+'<p>'+(k==='D'?t('ແພງກວ່າລົດໄວ, ເບິ່ງລາຄາໃນແອັບ','Costs more than the fast train. See the app'):!f?t('ເບິ່ງລາຄາໃນແອັບ','See the app for the fare'):k==='V'?'<b>'+kip(f[2])+'</b>':t('ຊັ້ນ 2','2nd class')+' <b>'+kip(f[0])+'</b><br>'+t('ຊັ້ນ 1','1st class')+' <b>'+kip(f[1])+'</b>')+'</p></div></li>'}).join('')+'</ul>'
  if(!f)h+='<p class="note">'+t('ເຮົາຍັງບໍ່ຮູ້ຄ່າປີ້ຊ່ວງນີ້. ເບິ່ງໃນແອັບ LCR Ticket ໄດ້.','We don’t have this fare. Look in the LCR Ticket app.')+'</p>'
 }
 h+=src(t('ເວລາໃຊ້ຕັ້ງແຕ່ 1 ທັນວາ 2026. ຄ່າປີ້ແມ່ນຂອງເດືອນສິງຫາ 2026 ຈາກເວັບທີ່ບໍ່ແມ່ນຂອງບໍລິສັດລົດໄຟ, ຈຶ່ງອາດປ່ຽນໄດ້.','Times are from 1 Dec 2026. Fares are from August 2026 on a site not run by the railway, so they may have changed.')+' '+link(t('ເວລາ','Times'),'https://hobomaps.com/RailwayTimetableLaos.jpg')+' · '+link(t('ຄ່າປີ້','Fares'),'https://hobomaps.com/RailFaresVientiane.jpg'))
 h+=more(t('ຊື້ປີ້ລົດໄຟແນວໃດ?','How do I buy a train ticket?'),'<ul><li>'+[t('ຊື້ໄດ້ກ່ອນ 7 ມື້. ຂາໄປ ແລະ ຂາກັບຊື້ແຍກກັນ.','You can buy from 7 days before. Get each direction separately.'),t('ຊື້ໃນແອັບ LCR Ticket, ຢູ່ສະຖານີ ຫຼື ຜ່ານໂຮງແຮມ. ຊື້ນອກສະຖານີບວກປະມານ 20,000 ₭ ຕໍ່ປີ້.','Use the LCR Ticket app, a station counter or your hotel. Off-station sales add about 20,000 ₭ per ticket.'),t('ຊື້ຢູ່ສະຖານີ ໃຫ້ເອົາໜັງສືຜ່ານແດນຂອງທຸກຄົນ ແລະ ເງິນສົດກີບໄປ.','At the counter, bring every passenger’s passport and kip in cash.'),t('ກະເປົາບໍ່ເກີນ 20 ກິໂລໃນລົດໄວ. ມີດ, ສະເປ ແລະ ເຫຼົ້າທີ່ເປີດແລ້ວອາດຖືກຢຶດ.','The limit on fast trains is 20 kg. Knives, sprays and opened alcohol may be confiscated.'),t('ທຸກສະຖານີຢູ່ນອກເມືອງ. ວຽງຈັນປະມານ 14 ກມ, ຫຼວງພະບາງປະມານ 12 ກມ.','Stations are outside town: about 14 km in Vientiane and 12 km in Luang Prabang.')].join('</li><li>')+'</li></ul>'+src(link('Seat61','https://www.seat61.com/Laos.htm')+' · '+link('Hobo Maps','https://hobomaps.com/Lao-ChinaRailwaySchedules.html')),false,'ticket')
 h+=more(t('ລົດເມຈາກວຽງຈັນໄປພາກໃຕ້','Buses south from Vientiane'),bus16([[t('ທ່າແຂກ','Thakhek'),'250,000 ₭','280,000–300,000 ₭'],[t('ສະຫວັນນະເຂດ','Savannakhet'),'310,000 ₭','340,000–370,000 ₭'],[t('ປາກເຊ','Pakse'),'400,000 ₭','450,000–500,000 ₭'],[t('ຊຽງຂວາງ','Xieng Khouang'),'350,000 ₭','380,000–400,000 ₭']])+src(t('ປ້າຍສະຖານີສາຍໃຕ້ 3 ເມສາ 2026. ລາຄາຊົ່ວຄາວຊ່ວງນ້ຳມັນແພງ ອາດປ່ຽນແລ້ວ.','Southern Bus Station board, 3 Apr 2026. Temporary fares during the fuel price rise may have changed.')+' '+link(t('ປ້າຍ','Board'),'https://mail.hobomaps.com/VteSouthBusFares2026.jpg')),false,'bus')
 h+=more(t('ເຮືອຊ້າ ຫ້ວຍຊາຍ–ຫຼວງພະບາງ','Slow boat, Houayxay–Luang Prabang'),'<p>'+t('ໃຊ້ເວລາ 2 ມື້ ນອນປາກແບ່ງ 1 ຄືນ. ປະມານ 500,000 ₭ ຕໍ່ຄົນ ບໍ່ລວມທີ່ພັກ. ກວດວ່າມີເສື້ອຊູຊີບພໍທຸກຄົນກ່ອນຂຶ້ນເຮືອ.','Two days with a night in Pakbeng. About 500,000 ₭ per person, room not included. Check there is a life jacket for everyone before boarding.')+'</p>'+src(link('Backpackers Wanderlust, 2026','https://www.backpackerswanderlust.com/slow-boat-laos/')),false,'boat')
 h+=more(t('ມາລາວຈາກປະເທດເພື່ອນບ້ານ','Getting here from neighbouring countries'),'<ul><li>'+[t('<b>ບາງກອກ:</b> ລົດໄຟນອນ 133 ອອກ 21:25 ຮອດຄຳສະຫວາດ 09:05. ຕູ້ນອນ 784–874 ບາດ.','<b>Bangkok:</b> sleeper train 133 leaves 21:25 and reaches Khamsavath 09:05. Berths 784–874 baht.'),t('<b>ຄຸນໝິງ:</b> ລົດໄຟຕົງ 2 ຂະບວນຕໍ່ມື້ ໄປຫຼວງພະບາງ ແລະ ວຽງຈັນ.','<b>Kunming:</b> two direct trains a day to Luang Prabang and Vientiane.'),t('<b>ຮ່າໂນ້ຍ:</b> ລົດນອນໄປວຽງຈັນ ປະມານ 20 ຊົ່ວໂມງ.','<b>Hanoi:</b> sleeper bus to Vientiane, about 20 hours.'),t('<b>ອຸບົນ:</b> ລົດເມຜ່ານວັງເຕົ່າໄປປາກເຊ 2–3 ຊົ່ວໂມງ.','<b>Ubon:</b> bus via Vang Tao to Pakse, 2–3 hours.')].join('</li><li>')+'</li></ul>'+src(link('Seat61','https://www.seat61.com/Laos.htm')+' · '+t('ກວດວ່າດ່ານຮັບວີຊາປະເພດໃດໃນແຖບ “ກ່ອນໄປ”.','See “Before you go” for which visas each crossing accepts.')),false,'border')
 h+='<p class="warn">'+t('ທາງເລກ 13 ເໜືອ ຊ່ວງອຸດົມໄຊ–ບໍ່ເຕ່ນ ປິດຍ້ອນນ້ຳຖ້ວມທ້າຍເດືອນສິງຫາ 2026. ຍັງບໍ່ພົບຂ່າວເປີດຄືນ. ຖາມສະຖານີກ່ອນໄປ.','Route 13 North between Oudomxay and Boten closed after floods in late August 2026. We found no report that it has reopened. Ask locally before travelling.')+' '+link('KPL','https://kpl.gov.la/detail.aspx?id=106093')+'</p>'
}
if(k===5){
 const S=stays7[stay7]
 h+='<div class="city16">'+stays7.map((s,j)=>'<button aria-pressed="'+(j===stay7)+'" onclick="stay7='+j+';guide7(5,'+i+')"><i><u style="background:'+pic9(s.p)+'"></u></i><b>'+L(s.n)+'</b><small>'+t('ແຕ່ $','from $')+s.h[0][1]+'</small></button>').join('')+'</div><p class="say16">'+L(S.tip)+'</p><div class="band16">'+[['guest',0,30,t('ປະຢັດ','Budget'),t('ຕ່ຳກວ່າ $30','Under $30')],['hotel',30,100,t('ກາງໆ','Mid-range'),'$30–99'],['palace',100,1e9,t('ຫຼູ','Top end'),t('$100 ຂຶ້ນໄປ','$100 and up')]].map(([ic,a,b,n,m])=>{const l=S.h.filter(x=>x[1]>=a&&x[1]<b);return '<section>'+pic16(ic)+'<h3>'+n+'<small>'+m+'</small></h3>'+(l.map(([a,b])=>'<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a+' '+S.q+' Laos')+'"><span>'+a+'</span><b>$'+b.toLocaleString('en-US')+'</b></a>').join('')||'<p>'+t('ເຮົາຍັງບໍ່ພົບໃນເມືອງນີ້.','We haven’t found one in this town.')+'</p>')+'</section>'}).join('')+'</div>'
 if(S.x)h+='<p class="note">'+L(S.x)+'</p>'
 h+=src(t('ລາຄາຕໍ່ຫ້ອງຕໍ່ຄືນ ທີ່ເຮົາເຫັນວັນທີ 26–31 ທັນວາ 2026 (ຊ່ວງຄົນຫຼາຍ). ມື້ອື່ນອາດຖືກ ຫຼື ແພງກວ່າ. ເຮົາບໍ່ໄດ້ຄ່ານາຍໜ້າ.','Prices per room per night we saw on 26–31 Dec 2026, which is busy season. Other dates may be cheaper or dearer. We earn no commission.')+' '+link(t('ແຫຼ່ງລາຄາ','Price source'),S.u))
 h+=more(t('ຢາກນອນບ້ານກັບຄອບຄົວລາວບໍ?','Want to stay with a Lao family?'),'<p>'+t('ມີ 356 ຄອບຄົວ ໃນ 39 ບ້ານທີ່ເປີດຮັບແຂກ ເຊັ່ນ ກອງລໍ, ດອນໂຄ ແລະ ດອນແດງ. ກ່ອນຈອງ ຖາມ 3 ຢ່າງ: ລາຄາຕໍ່ຄົນບໍ, ມີເຂົ້າກິນຈັກຄາບ, ແລະ ບ້ານໄດ້ສ່ວນແບ່ງເທົ່າໃດ. ຢ່າລືມເງິນສົດກີບ.','Some 356 families in 39 villages take guests, including Kong Lor, Don Kho and Don Daeng. Ask three things first: is the price per person, how many meals come with it, and how much goes to the village. Bring kip in cash.')+'</p>'+src(link(t('ສະຖິຕິການທ່ອງທ່ຽວ 2025','Tourism statistics 2025'),'https://tdd.gov.la/media/attachments/2026/09/03/2025-.pdf')),false,'home')
 h+=more(t('ກ່ອນຈອງ ຖາມຫຍັງແດ່?','What should I ask before booking?'),'<ul><li>'+[t('ໂຮງແຮມລະດັບສູງມັກບວກພາສີ ແລະ ຄ່າບໍລິການ ປະມານ 20%. ຖາມລາຄາລວມ.','Upmarket hotels often add about 20% in tax and service. Ask for the total.'),t('ຖາມວ່າມີການກໍ່ສ້າງຢູ່ໃກ້ບໍ່ ແລະ ອ່ານຄຳເຫັນຫຼ້າສຸດ.','Ask about nearby construction and read recent reviews.'),t('ເຮືອນພັກນ້ອຍມັກຮັບແຕ່ເງິນສົດ.','Small guesthouses often take cash only.'),t('ດາວໃຊ້ກັບໂຮງແຮມ. ເຮືອນພັກໃນລາວຈັດລະດັບເປັນ 1–3 ດອກຈຳປາ.','Stars are for hotels. Lao guesthouses are graded with 1–3 champa flowers.')].join('</li><li>')+'</li></ul>')
}
if(k===3){
 h+='<h3>'+t('ປະຕິທິນບຸນ 2027','Festival calendar 2027')+'</h3><div class="fest16">'+next9(500).filter(e=>e.u.includes('idctravel')).map(e=>{const [x,y,z,long]=big15(e),A=art15[e.g];return '<button onclick="jump('+e.p+')"><span class="art15'+(A[2]?' dark':'')+'" style="background:'+A[0]+'">'+pic15(e.g)+'<time class="'+(long?'long':'')+'"><b>'+y+'</b>'+(z?'<small>'+z+'</small>':'')+'</time></span><b>'+L(e.n)+'</b><small>'+P[e.p][+en]+', '+st9()[e.s]+'</small></button>'}).join('')+'</div><p><a class="link16" href="events.html">'+t('ເບິ່ງກິດຈະກຳທັງໝົດ','See all events')+'</a></p>'
 h+=src(t('ລາວຍັງບໍ່ມີປະຕິທິນທາງການປີ 2027 ທີ່ເຮົາພົບ. “ວັນປະມານ” ນັບຕາມດວງຈັນ ແລະ ອາດເລື່ອນໄດ້.','We found no official 2027 calendar. “Date may move” means it follows the moon.')+' '+link('IDC Travel','https://www.idctravel.com/blog/festivals-in-laos.html')+' · '+link('Asian Trails','https://www.asiantrails.travel/destinations/laos-events/'))
 h+=more(t('ມໍລະດົກ UNESCO ຂອງລາວ','UNESCO heritage in Laos'),'<p><b>'+t('ວັດທະນະທຳທີ່ຍັງມີຊີວິດ','Living heritage')+'</b><br>'+t('ດົນຕີແຄນ (2017), ການຕ່ຳລາຍນາກ (2023), ຟ້ອນລຳວົງ (2024) ແລະ ລາບ (2026)','Khaen music (2017), Naga motif weaving (2023), lamvong dance (2024) and larb (2026)')+'</p><p><b>'+t('ມໍລະດົກໂລກ','World Heritage sites')+'</b><br>'+t('ຫຼວງພະບາງ (1995) · ວັດພູ (2001) · ທົ່ງໄຫຫີນ (2019) · ຫີນໜາມໜໍ່ (2025)','Luang Prabang (1995) · Vat Phou (2001) · Plain of Jars (2019) · Hin Nam No (2025)')+'</p>'+src(link('UNESCO','https://ich.unesco.org/en/state/lao-people-s-democratic-republic-LA')),false,'unesco')
 h+=more(t('ຕັກບາດ ແລະ ເຂົ້າວັດໃຫ້ງາມ','Being a good guest at temples'),'<ul><li>'+[t('ເບິ່ງຢ່າງງຽບໆຈາກອີກຟາກທາງ. ບໍ່ໃຊ້ແຟລດ ແລະ ບໍ່ຢືນຂວາງພະ.','Watch quietly from across the street. No flash, and never block the monks.'),t('ໃສ່ບາດສະເພາະຖ້າມີສັດທາ. ຊື້ເຂົ້າຈາກຕະຫຼາດເຊົ້າ, ຖອດເກີບ ແລະ ປົກບ່າກັບຂາ.','Give alms only if it is meaningful to you. Buy rice at the morning market, remove your shoes and cover shoulders and legs.'),t('ໃນວັດ ຖອດເກີບກ່ອນເຂົ້າສິມ ແລະ ບໍ່ແຕະພະພຸດທະຮູບ.','At temples, remove shoes before entering the sim and do not touch Buddha images.'),t('ໃນບ້ານ ຂໍອະນຸຍາດກ່ອນຖ່າຍຮູບ ແລະ ບໍ່ແຈກເງິນ ຫຼື ເຂົ້າໜົມໃຫ້ເດັກ.','In villages, ask before taking photos and do not hand money or sweets to children.')].join('</li><li>')+'</li></ul>',false,'alms')
 h+=more(t('ບ້ານຫັດຖະກຳອ້ອມຫຼວງພະບາງ','Craft villages around Luang Prabang'),'<ul><li>'+[t('<b>ບ້ານຜານົມ:</b> ຜ້າໄໝ ແລະ ຜ້າຝ້າຍຂອງຊາວລື້','<b>Ban Phanom:</b> Lue silk and cotton'),t('<b>ບ້ານຊ້າງຄ້ອງ:</b> ເຈ້ຍສາ ແລະ ຜ້າຕ່ຳ','<b>Ban Xang Khong:</b> saa paper and weaving'),t('<b>ບ້ານຈ່ານ:</b> ເຄື່ອງປັ້ນດິນເຜົາ, ຝັ່ງຈອມເພັດ','<b>Ban Chan:</b> pottery, on the Chomphet side'),t('<b>ບ້ານຫາດຫ່ຽນ:</b> ມີດ ແລະ ເຄື່ອງມືເຫຼັກ','<b>Ban Hat Hien:</b> knives and forged tools')].join('</li><li>')+'</li></ul><p>'+t('ຖາມຜູ້ຂາຍວ່າໃຜເຮັດ ແລະ ເຮັດຢູ່ບ້ານໃດ.','Ask who made the piece and in which village.')+'</p>',false,'craft')
 h+=more(t('ບາສີ ແລະ ຝ້າຍຂາວ','Baci and the white threads'),'<p>'+t('ຕາມຄວາມເຊື່ອລາວ ພິທີນີ້ເອີ້ນຂວັນທັງ 32 ກັບຄືນມາ. ເຈົ້າພາບອາດຜູກຝ້າຍຂາວໃສ່ຂໍ້ແຂນເພື່ອອວຍພອນຕ້ອນຮັບ ຫຼື ສົ່ງຄົນເດີນທາງ.','In Lao belief, a baci calls back the 32 khwan, or spirits. Hosts may tie white threads around wrists to welcome someone or wish them well before a journey.')+'</p>',false,'baci')
 h+=more(t('50 ຊົນເຜົ່າ, 4 ໝວດພາສາ','50 ethnic groups, 4 language families'),'<p>'+t('ລາວ-ໄຕ 8, ມອນ-ຂະແມ 33, ມົ້ງ-ອິວມ້ຽນ 2 ແລະ ຈີນ-ທິເບດ 7. ເອີ້ນຊື່ຕາມທີ່ຄົນໃນຊຸມຊົນໃຊ້ເອງ.','Lao-Tai 8, Mon-Khmer 33, Hmong-Iu Mien 2 and Chinese-Tibetan 7. Use the names communities use for themselves.')+'</p>',false,'people')
}
if(k===2){
 h+='<h3>'+t('ໄປເດືອນໃດດີ?','Which month is best?')+'</h3><div class="year16">'+[0,0,1,1,2,2,2,2,2,2,0,0].map((s,m)=>'<span class="m'+s+(m===+today9.slice(5,7)-1?' on':'')+'">'+pic16(['cool','hot','rain'][s])+L(months9[m])+'</span>').join('')+'</div><p class="key7"><span><i class="m0"></i>'+t('ເຢັນ ແລະ ແຫ້ງ','Cool and dry')+'</span> <span><i class="m1"></i>'+t('ຮ້ອນ, ພາກເໜືອມີຄວັນໄຟ','Hot, smoky in the north')+'</span> <span><i class="m2"></i>'+t('ລະດູຝົນ','Rainy season')+'</span>'+'</p>'
 h+='<h3>'+t('ຂ້ອຍຕ້ອງມີວີຊາບໍ?','Do I need a visa?')+'</h3>'+visa16([[t('ວີຊາໜ້າດ່ານ','Visa on arrival'),t('$40 (ຈີນ, ຫວຽດນາມ $20)','$40 (China, Vietnam $20)'),t('30 ວັນ','30 days')],['eVisa',t('$50 ສຳລັບຫຼາຍປະເທດ (ຈີນ, ຫວຽດນາມ $35)','$50 for many countries (China, Vietnam $35)'),t('30 ວັນ','30 days')],[t('ຍົກເວັ້ນ: ອາຊຽນ, ຍີ່ປຸ່ນ, ເກົາຫຼີໃຕ້, ຣັດເຊຍ','Exempt: ASEAN, Japan, South Korea, Russia'),t('ບໍ່ເສຍ','Free'),t('30 ວັນ (ມຽນມາ 14)','30 days (Myanmar 14)')]])
 h+=src(t('ກົດປ່ຽນໄດ້. ກວດສັນຊາດຂອງເຈົ້າໃນເວັບທາງການ ຫຼື ຖາມສະຖານທູດກ່ອນຊື້ປີ້.','Rules change. Check your nationality on the official site or with an embassy before you buy tickets.')+' '+link('Lao eVisa','https://laoevisa.gov.la/info'))
 h+=more(t('ເຂົ້າດ່ານໃດໄດ້ແດ່?','Which border can I use?'),gates16([[t('ທັງສອງ','Both'),t('ສະໜາມບິນວັດໄຕ, ຫຼວງພະບາງ, ປາກເຊ · ຂົວ 1, 2, 4 · ສະຖານີຄຳສະຫວາດ · ດ່ານທາງບົກບໍ່ເຕ່ນ','Wattay, Luang Prabang and Pakse airports · Bridges 1, 2, 4 · Khamsavath station · Boten road crossing')],[t('ໜ້າດ່ານເທົ່ານັ້ນ','On arrival only'),t('ຂົວ 3 ທ່າແຂກ · ວັງເຕົ່າ · ແດນສະຫວັນ · ໜອງນົກຂຽນ','Bridge 3 Thakhek · Vang Tao · Dansavan · Nong Nok Khiene')],[t('eVisa ເທົ່ານັ້ນ','eVisa only'),t('ສະຖານີລົດໄຟບໍ່ເຕ່ນ','Boten railway station')],[t('ບໍ່ຮັບທັງສອງ','Neither'),t('ຂົວ 5 ປາກຊັນ · ສະໜາມບິນສະຫວັນນະເຂດ · ນ້ຳພາວ · ນາເພົ້າ','Bridge 5 Paksan · Savannakhet airport · Nam Phao · Na Phao')]])+src(link(t('ກົມກວດຄົນເຂົ້າ-ອອກເມືອງ','Department of Immigration'),'https://www.immigration.gov.la/en/checkpoint')),true,'gate')
 h+=more(t('ຢ່າລືມຕື່ມຟອມອອນລາຍ','Don’t forget the online form'),'<p>'+t('ບໍ່ເສຍຄ່າ. ຕື່ມພາຍໃນ 3 ວັນກ່ອນເຂົ້າ ແລະ ກ່ອນອອກ. ຢືນຢັນແລ້ວວ່າໃຊ້ຢູ່ສະໜາມບິນວັດໄຕ, ຫຼວງພະບາງ, ປາກເຊ ແລະ ຂົວ 1. ດ່ານອື່ນອາດໃຊ້ແລ້ວ ຕື່ມໄວ້ກ່ອນຈະດີກວ່າ.','Free. Complete it within 3 days before arrival and again before departure. Confirmed at Wattay, Luang Prabang and Pakse airports and Bridge 1. Other crossings may use it too, so fill it in anyway.')+'</p>'+link('immigration.gov.la','https://www.immigration.gov.la/'),false,'form')
 h+=more(t('ຕ້ອງໃຊ້ເງິນເທົ່າໃດ?','How much money do I need?'),'<ul><li>'+[t('1 ໂດລາ ປະມານ 22,500 ₭ (31 ທັນວາ 2026).','US$1 is about 22,500 ₭ (31 Dec 2026).'),t('ງົບຕໍ່ຄົນຕໍ່ມື້: ປະຢັດ $20–30, ປານກາງ $35–60.','Daily budget per person: $20–30 backpacker, $35–60 mid-range.'),t('ຕູ້ ATM ຖອນໄດ້ຄັ້ງລະ 2–2.5 ລ້ານກີບ ເສຍຄ່າທຳນຽມຢ່າງໜ້ອຍ 40,000 ₭.','ATMs give 2–2.5 million kip at a time and charge at least 40,000 ₭.'),t('ຄ່າເຂົ້າວັດ ແລະ ຫໍພິພິທະພັນຫຼັກ 30,000–60,000 ₭.','Main temples and museums cost 30,000–60,000 ₭.')].join('</li><li>')+'</li></ul>'+src(link('BCEL','https://www.bcel.com.la/bcel/exchange-rate.html?lang=en')),false,'money')
 h+=more(t('ທ່ຽວໃຫ້ປອດໄພ','Staying safe'),'<ul><li>'+[t('<b>ເຫຼົ້າ:</b> ດື່ມສະເພາະທີ່ປິດຝາສະໜິດ. ຢ່າຮັບເຫຼົ້າແຈກຟຣີ. ຖ້າຕາມົວ, ຮາກ ຫຼື ສັບສົນ ໄປໂຮງໝໍທັນທີ.','<b>Alcohol:</b> stick to sealed drinks and refuse free shots. Blurred vision, vomiting or confusion means go to hospital at once.'),t('<b>ທາງ:</b> ໃສ່ໝວກກັນກະທົບ ແລະ ຫຼີກເວັ້ນການເດີນທາງກາງຄືນ.','<b>Roads:</b> wear a helmet and avoid travelling at night.'),t('<b>ລະເບີດຕົກຄ້າງ:</b> ຍ່າງຕາມທາງທີ່ມີປ້າຍ ແລະ ຢ່າແຕະວັດຖຸສົງໄສ.','<b>Unexploded ordnance:</b> stay on marked paths and never touch suspicious objects.'),t('<b>ປະກັນ:</b> ນອກນະຄອນຫຼວງ ບໍລິການສຸກເສີນມີຈຳກັດ ຄວນມີປະກັນເດີນທາງ.','<b>Insurance:</b> emergency care is limited outside the capital, so get travel cover.')].join('</li><li>')+'</li></ul>'+src(link('FCDO','https://www.gov.uk/foreign-travel-advice/laos/safety-and-security')),false,'safe')
}
h=h.replace('</div>','</div><p class="in10">'+intro10[k][+en]+'</p>')
if(k===4)h+=ride10()
if(k>5)h+=guide10(k)
if(d.open)d.close()
$('#guide').innerHTML=h+'</div>'
history[focus?'pushState':'replaceState'](null,'','?'+at(i)+(k===4?'&from='+from7+'&to='+to7:'')+'#'+slug[k]+(k===1&&r?'/'+r:''))
if(focus&&$('#guide').getBoundingClientRect().top<0)$('#guide').scrollIntoView()
const on=$('.top7 [aria-pressed=true]')
if(k===4)run16()
const c16=$('#guide .city16 [aria-pressed=true]');if(c16){const b=c16.parentElement;b.scrollLeft=c16.offsetLeft-b.offsetLeft-20}
if(on){const box=on.parentElement;box.scrollLeft=on.offsetLeft-box.offsetLeft-20;if(focus)on.focus({preventScroll:true})}
}
// ---- pictures and helpers for the guide ----
const stop16=[['temple','falls','cave'],['culture','cave','bag','falls','craft'],['temple','ruin','falls','craft','coffee','plane'],['culture','cave','falls','travel','cave','ruin','coffee','plane']]
const mode16=x=>/^train|· train/i.test(x)?'travel':/fly|^about 1 h/i.test(x)?'plane':/boat|ferry/i.test(x)?'boat':/bus|van/i.test(x)?'bus':'tuk'
// provinces on the way, joined in order; a province shows the days of its first visit
function map16(R){
 const seq=[],days={};let last=-1
 if(R.stops[0][1]!==13)seq.push(13)
 for(const [d,j] of R.stops){const [a,b]=[d.split('–')[0],d.split('–').pop()];if(j!==last){seq.push(j);days[j]??=[a,b,0]}else if(!days[j][2])days[j][1]=b;for(const q in days)if(+q!==j)days[q][2]=1;last=j}
 const pt=j=>[P[j][12],P[j][13]],on=new Set(R.stops.map(x=>x[1])),line=seq.map((j,n)=>{const [x,y]=pt(j);if(!n)return 'M'+x+' '+y;const [a,b]=pt(seq[n-1]),k=n%2?26:-26;return 'Q'+((a+x)/2+k)+' '+((b+y)/2-k)+' '+x+' '+y}).join('')
 return '<svg class="map16" viewBox="50 20 600 640" role="img" aria-label="'+t('ແຜນທີ່ແຂວງໃນແຜນນີ້','Map of the provinces in this plan')+'">'+P.map((p,j)=>'<path class="'+(on.has(j)?'on':'')+'" d="'+p[11]+'"/>').join('')+'<path class="way" d="'+line+'"/>'+Object.entries(days).map(([j,[a,b]])=>{const [x,y]=pt(j),s=a===b?a:a+'–'+b,w=s.length*13+26;return '<g><rect x="'+(x-w/2)+'" y="'+(y-22)+'" width="'+w+'" height="44" rx="22"/><text x="'+x+'" y="'+(y+9)+'">'+s+'</text></g>'}).join('')+'</svg><p>'+t('ເລກແມ່ນມື້ທີ່ຢູ່ແຂວງນັ້ນ. ເສັ້ນບໍ່ແມ່ນທາງແທ້.','Numbers are the days in that province. The line is not the real road.')+'</p>'
}
let end16='to',ran16=''
function tap16(j){
 if(end16==='from'){if(j===to7)to7=from7;from7=j;end16='to'}else{if(j===from7)from7=to7;to7=j}
 guide7(4,cur);$('.rail16 [data-j="'+j+'"]')?.focus({preventScroll:true})
}
function rail16(){
 const a=Math.min(from7,to7),b=Math.max(from7,to7),at=j=>(j+.5)/6*100
 return '<h3>'+t('ຖ້ຽວລົດໄຟລາວ–ຈີນ','Laos–China Railway times')+'</h3><div class="rail16"><div class="ends16"><button aria-pressed="'+(end16==='from')+'" onclick="end16=\'from\';guide7(4,cur)"><small>'+t('ຈາກ','From')+'</small><b>'+lo9(stations7[from7])+'</b></button><button class="swap16" aria-label="'+t('ສະຫຼັບ','Swap')+'" onclick="[from7,to7]=[to7,from7];guide7(4,cur)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h15l-4-4M20 16H5l4 4"/></svg></button><button aria-pressed="'+(end16==='to')+'" onclick="end16=\'to\';guide7(4,cur)"><small>'+t('ໄປ','To')+'</small><b>'+lo9(stations7[to7])+'</b></button></div><p>'+(end16==='from'?t('ກົດສະຖານີທີ່ຈະຂຶ້ນ.','Tap the station you leave from.'):t('ກົດສະຖານີທີ່ຈະລົງ.','Tap the station you are going to.'))+'</p><div class="track16"><svg class="land16" viewBox="0 0 960 150" preserveAspectRatio="none" aria-hidden="true"><path fill="#a9d3c0" d="M0 150V96C60 84 90 100 130 60 160 30 190 34 210 70 230 40 262 22 286 60 310 96 360 70 400 58 440 46 470 84 520 66 560 50 580 12 620 20 660 28 664 70 700 60 740 48 760 26 800 40 850 56 880 80 960 62V150Z"/><path fill="#8cc2a9" d="M0 150V120C120 96 200 128 330 112S560 92 700 114 880 106 960 100V150Z"/></svg><i class="bar16" style="left:'+at(0)+'%;right:'+at(0)+'%"></i><i class="bar16 on" style="left:'+at(a)+'%;right:'+(100-at(b))+'%"></i><span class="tr16'+(from7>to7?' back':'')+'" style="left:'+at(to7)+'%"><svg viewBox="0 0 92 40" aria-hidden="true"><path fill="#c8452d" d="M2 8Q2 4 6 4H60Q80 4 90 26 91 32 84 32H6Q2 32 2 28Z"/><path fill="#fffaf0" d="M2 22H88L90 26H2Z"/><path fill="#d7eef0" d="M8 9H20V18H8ZM25 9H37V18H25ZM42 9H54V18H42ZM60 9Q72 9 79 18H60Z"/><circle cx="18" cy="34" r="4" fill="#24564a"/><circle cx="68" cy="34" r="4" fill="#24564a"/></svg></span>'+stations7.map((x,j)=>'<button data-j="'+j+'" class="'+(j===from7||j===to7?'end':j>a&&j<b?'mid':'')+'" aria-pressed="'+(j===from7||j===to7)+'" onclick="tap16('+j+')"><i></i><b>'+lo9(x)+'</b></button>').join('')+'</div></div>'
}
// the little train runs once from the first station to the second when the trip changes
function run16(){
 const k=from7+'-'+to7,e=$('.tr16');if(!e||ran16===k)return
 const first=!ran16;ran16=k
 if(!first&&!matchMedia('(prefers-reduced-motion:reduce)').matches)e.animate([{left:(from7+.5)/6*100+'%'},{left:(to7+.5)/6*100+'%'}],{duration:900,easing:'cubic-bezier(.45,.05,.25,1)'})
}
const bus16=l=>'<div class="bus16">'+l.map(([a,b,c])=>'<div>'+pic16('bus')+'<b>'+a+'</b><span>'+t('ທຳມະດາ','Normal')+' <strong>'+b+'</strong></span><span>VIP <strong>'+c+'</strong></span></div>').join('')+'</div>'
const visa16=l=>'<div class="visa16">'+l.map(([a,b,c],j)=>{const m=b.match(/^(\$\d+)\s*(.*)$/)||[0,b,''];return '<div class="v'+j+'"><b>'+a+'</b><strong>'+m[1]+'</strong>'+(m[2]?'<span>'+m[2].replace(/^\((.*)\)$/,'$1')+'</span>':'')+'<em>'+c+'</em></div>'}).join('')+'</div>'
const gates16=l=>'<div class="gates16">'+l.map(([a,b],j)=>'<div class="g'+j+'"><b>'+a+'</b><p>'+b.split(' · ').map(x=>'<span>'+x+'</span>').join('')+'</p></div>').join('')+'</div>'
function stays7open(i){const j=stays7.findIndex(s=>s.p===i);if(j<0)return jump(i,1);stay7=j;guide7(5,i)}
// the address holds the tab, province and train stations, so Back and shared links work
function openHash7(){
 const m=location.hash.match(/^#(?:guide\/?)?(\w+)?(?:\/(\d))?$/)||[],q=new URLSearchParams(location.search),i=P.findIndex(p=>p[1]===q.get('province')),st=k=>q.has(k)&&stations7[+q.get(k)]?+q.get(k):null
 if(i>=0)cur=i
 from7=st('from')??from7;to7=st('to')??to7
 guide7(Math.max(0,slugs7.indexOf(m[1])),cur,+m[2]||0)
}
d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}})
