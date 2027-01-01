// painamlao: longer content for every page. Text pairs are [Lao, English]. Facts read on 31 Dec 2026; each block names its source.
const src10=(...l)=>'<small class="src7">'+t('ແຫຼ່ງຂໍ້ມູນ: ','Sources: ')+l.map(([n,u,d])=>`<a target="_blank" rel="noopener" href="${u}">${n}</a>${d?' '+lo9(d):''}`).join(', ')+'</small>'
const fold10=(a,b,open,ic)=>`<details class="more7${ic?' m16':''}"${open?' open':''}><summary>${ic?pic16(ic)+'<span>'+a+'</span>':a}</summary><div>${b}</div></details>`
const list10=l=>'<ul>'+l.map(x=>'<li>'+lo9(x)+'</li>').join('')+'</ul>'
const table10=(h,r)=>'<div class="scroll7"><table><thead><tr>'+h.map(x=>`<th scope="col">${x}</th>`).join('')+'</tr></thead><tbody>'+r.map(x=>'<tr>'+x.map((y,j)=>j?`<td>${y}</td>`:`<th scope="row">${y}</th>`).join('')+'</tr>').join('')+'</tbody></table></div>'
const TL='https://www.tourismlaos.org/'

/* ---------- Map: what each province is known for, and more places [Lao, English, about, about] ---------- */
const page10=['northern-provinces/sainyabuli-province/','attapeu-province/','northern-provinces/bokeo/','central-provinces/bolikhamsai-province/','southern-provinces/champasak-province/','northern-provinces/houaphanh-province/','central-provinces/khammouane-province/','northern-provinces/luang-namtha-province/','northern-provinces/louangphabang-province/','oudomxay-province/','northern-provinces/phongsali-province/','southern-provinces/salavan-province/','central-provinces/savannakhet-province/','central-provinces/vientiane-capital/','','','southern-provinces/xekong-province/','northern-provinces/xiangkhouang-province/']
const about10=[
['ແຂວງຊ້າງ. ມີວັດເກົ່າ, ບ້ານຊາວລື້ຢູ່ເມືອງເງິນ ແລະ ບຸນຊ້າງໃນເດືອນກຸມພາ.','Elephant country, with old temples, Tai Lue villages in Muang Ngeun and an elephant festival in February.'],
['ຊາຍແດນໃຕ້ສຸດ ມີຕະຫຼາດເຊົ້າຂອງຫຼາຍຊົນເຜົ່າ ແລະ ໜອງຟ້າ ໜອງນ້ຳປາກພູໄຟເກົ່າ.','The far south-east: a morning market shared by many ethnic groups, and Nong Fa crater lake.'],
['ປະຕູຈາກໄທ ແລະ ຈຸດເລີ່ມເຮືອຊ້າໄປຫຼວງພະບາງ. ປ້ອມກາໂນເບິ່ງໄດ້ແຕ່ຈາກນອກ, ຂ້າງໃນປິດ.','The gateway from Thailand and the start of the slow boat to Luang Prabang. Fort Carnot is closed inside, so view it from outside.'],
['ແວ່ຕາມທາງໄປພາກໃຕ້. ວັດພະບາດມີຮອຍພະບາດໃຫຍ່ ແລະ ທາງເລກ 8 ຜ່ານພູຫີນປູນ.','A stop on the way south. Wat Phabath has a large Buddha footprint, and Route 8 runs through limestone country.'],
['ໃຈກາງພາກໃຕ້: ວັດພູມໍລະດົກໂລກ, ສີພັນດອນ ແລະ ກາເຟພູພຽງບໍລະເວນ.','The heart of the south: World Heritage Vat Phou, the 4,000 Islands and Bolaven coffee.'],
['ຖ້ຳທີ່ຜູ້ນຳ ແລະ ປະຊາຊົນກວ່າ 20,000 ຄົນຫຼົບໄພໃນສົງຄາມ ແລະ ຜ້າໄໝຊຳເໜືອ.','Caves that sheltered leaders and over 20,000 people in wartime, and the silk of Xam Neua.'],
['ແຜ່ນດິນຖ້ຳ ແລະ ພູຫີນປູນ. ຫີນໜາມໜໍ່ເປັນມໍລະດົກໂລກທາງທຳມະຊາດແຫ່ງທຳອິດຂອງລາວ ໃນປີ 2025.','Cave and karst country. In 2025 Hin Nam No became the first natural World Heritage site in Laos.'],
['ຍ່າງປ່າ ແລະ ພັກບ້ານຊົນເຜົ່າອ້ອມນ້ຳຫ້າ. ຕະຫຼາດເຊົ້າເມືອງສິງຄວນໄປແຕ່ 07:00.','Forest treks and village stays around Nam Ha. Reach Muang Sing morning market by 07:00.'],
['ເມືອງມໍລະດົກໂລກຕັ້ງແຕ່ປີ 1995. ມີວັດ, ເຮືອນເກົ່າ ແລະ ບ້ານຫັດຖະກຳທີ່ຍັງເຮັດວຽກຢູ່.','A World Heritage town since 1995, with temples, old houses and working craft villages.'],
['ສາຍຕໍ່ລົດໄຟ, ເຮືອ ແລະ ທາງໄປເໜືອ. ປາກແບ່ງແມ່ນບ່ອນນອນກາງທາງຂອງເຮືອຊ້າ.','Where trains, boats and northern roads meet. Slow-boat passengers sleep in Pakbeng.'],
['ເໜືອສຸດຂອງລາວ: ເຮືອນໄມ້ແບບຢູນນານ, ຊາ ແລະ 28 ຊົນເຜົ່າ.','The far north: Yunnanese wooden houses, tea and 28 ethnic groups.'],
['ຕາດເລາະ, ກາເຟ ແລະ ບ້ານຕ່ຳຜ້າຊາວກະຕູ.','Tad Lo waterfall, coffee and Katu weaving villages.'],
['ເມືອງເກົ່າຍຸກອານານິຄົມທີ່ຄົນຍັງບໍ່ຫຼາຍ, ພະທາດອີງຮັງ ແລະ ຫໍໄຕໜັງສືໃບລານ.','A quiet colonial old town, That Ing Hang and a library of palm-leaf books.'],
['ວັດ ແລະ ຫໍພິພິທະພັນຫຼາຍທີ່ສຸດໃນປະເທດ. ທາດຫຼວງປິດວັນຈັນ.','More temples and museums than anywhere else in Laos. That Luang closes on Mondays.'],
['ວັງວຽງ: ພູຫີນປູນ, ຖ້ຳ ແລະ ນ້ຳຊອງ. ລົດໄຟຈາກວຽງຈັນປະມານ 1 ຊົ່ວໂມງ.','Vang Vieng: karst peaks, caves and the Nam Song. About an hour by train from Vientiane.'],
['ແຂວງພູສູງ. ອັງກິດແນະນຳໃຫ້ໄປສະເພາະກໍລະນີຈຳເປັນ, ເວັບຈຶ່ງບໍ່ແນະນຳບ່ອນເພີ່ມ.','A mountain province. UK advice is against all but essential travel, so we do not suggest more places here.'],
['ບ້ານກະຕູ, ຕະລຽງ, ແງະ ແລະ ອາລັກ. ລະດູຝົນເດີນທາງຍາກ.','Katu, Talieng, Nge and Alak villages. Travel is hard in the rainy season.'],
['ທົ່ງໄຫຫີນມໍລະດົກໂລກ ແລະ ເມືອງຄູນ ເມືອງຫຼວງເກົ່າຂອງພວນ. ຍ່າງໃນເຂດຫຼັກ MAG ສີຂາວ.','The World Heritage jars and Muang Khoun, the old Phuan capital. Stay on the white side of MAG markers.']]
const places10=[
[['ວັດສີບຸນເຮືອງ','Wat Sibounheuang','ພະນອນຍາວ 7 ແມັດ','A 7 m reclining Buddha'],['ເມືອງເງິນ','Muang Ngeun','ວັດ ແລະ ເຮືອນຊາວລື້','Tai Lue temples and houses'],['ເມືອງຫົງສາ','Hongsa','ວັດສີມຸງຄຸນ','Home of Wat Simoungkhoun'],['ເມືອງປາກລາຍ','Paklay','ອາຄານຝຣັ່ງ ແລະ ບຸນຜີຕາໂຂນ','Colonial buildings and a masked-ghost festival']],
[['ພະທາດໄຊເສດຖາ','Saysettha stupa Attapeu','ສ້າງປີ 1577','Built in 1577'],['ຕະຫຼາດເຊົ້າອັດຕະປື','Attapeu morning market','ໄປແຕ່ເຊົ້າໆ','Go at first light'],['ບ້ານທ່າຫີນ','Ban Thahine Attapeu','ບ້ານປັ້ນໝໍ້ດິນ','A pottery village'],['ທາງໂຮຈິມິນ','Ho Chi Minh Trail Attapeu','ຕ້ອງໄປກັບໄກ້ທ້ອງຖິ່ນ','Only with a local guide']],
[['ເມືອງເກົ່າສຸວັນນະໂຄມຄຳ','Souvannakhomkham ancient city','ຊາກເມືອງສະຕະວັດທີ 14–16, ພະເຈົ້າສູງ 7 ແມັດ','14th–16th-century ruins and a 7 m Buddha'],['ວັດຈອມເຂົາມະນີລັດ','Wat Jomkhaomanilat','ວັດເທິງພູເໜືອທ່າເຮືອຫ້ວຍຊາຍ','A hilltop temple in Houayxay'],['Gibbon Experience','Gibbon Experience Houayxay','ນອນເຮືອນເທິງຕົ້ນໄມ້ 2–3 ມື້','Treehouse stays of 2–3 days'],['ທ່າເຮືອຊ້າຫ້ວຍຊາຍ','Houayxay slow boat pier','ເລີ່ມທາງ 2 ມື້ໄປຫຼວງພະບາງ','Start of the two-day trip to Luang Prabang']],
[['ບ້ານນາ','Ban Na elephant tower','ຫໍເບິ່ງຊ້າງທີ່ຊຸມຊົນດູແລ','A community-run elephant watching tower'],['ຕາດເລິກ','Tad Leuk','ໃນປ່າສະຫງວນພູເຂົາຄວາຍ','In Phou Khao Khouay protected area'],['ຕາດຊາຍ','Tad Xay Phou Khao Khouay','ນ້ຳຕົກຂັ້ນໄດໃນປ່າດຽວກັນ','Another waterfall in the same forest'],['ຕະຫຼາດອິນດູຈີນ','Indochina Market Paksan','ເປີດ 04:00–18:00','Open 04:00–18:00']],
[['ສີພັນດອນ','Si Phan Don','ດອນໂຂງ, ດອນເດດ ແລະ ດອນຄອນ','Don Khong, Don Det and Don Khone'],['ຕາດຄອນພະເພັງ','Khone Phapheng Falls','ນ້ຳແຮງສຸດໃນລະດູຝົນ','Strongest in the rainy season'],['ດອນໂຄ','Don Kho Champasak','ເກາະຕ່ຳຜ້າໄໝ ມີໂຮມສະເຕ','A silk-weaving island with homestays'],['ຕາດເຍືອງ','Tad Yuang','ໃກ້ໄຮ່ກາເຟ ຫ່າງປາກເຊ 40 ກມ','Among coffee farms, 40 km from Pakse']],
[['ວັດໂພໄຊຍະຣາມ','Wat Phoxainaram Xam Neua','ພະທອງອາດສ້າງປີ 1565','Bronze Buddha, possibly from 1565'],['ຊຳໃຕ້','Xam Tai','ບ້ານຜ້າໄໝທີ່ມີຊື່ສຽງທີ່ສຸດ','Known for the finest silk'],['ຕະຫຼາດຊຳເໜືອ','Xam Neua market','ມີຮ້ານຜ້າທ້ອງຖິ່ນ ປົນກັບອາຫານສົດ','Some local textile stalls among the fresh food']],
[['ຖ້ຳພະ (ປ່າຝາ)','Tham Pa Fa Buddha Cave','ພະພຸດທະຮູບ 229 ອົງ ພົບໃນປີ 2004','229 Buddha images, found in 2004'],['ເມືອງເກົ່າທ່າແຂກ','Thakhek old town','ຕຶກຝຣັ່ງແຄມຂອງ','French-era streets by the Mekong'],['ຂຸນກອງແລງ','Khoun Kong Leng Lake','ໜອງນ້ຳສີຟ້າຂຽວ','A blue-green lake'],['ຖ້ຳເຊບັ້ງໄຟ','Xe Bang Fai Cave','ຖ້ຳແມ່ນ້ຳໃນຫີນໜາມໜໍ່','River cave in Hin Nam No']],
[['ຕະຫຼາດເມືອງສິງ','Muang Sing morning market','ດີສຸດ 07:00–08:00','Best 07:00–08:00'],['ບ້ານນ້ຳດີ','Ban Nam Dee Lanten village','ຜ້າຍ້ອມຄາມ ແລະ ເຈ້ຍໄມ້ໄຜ່ຂອງລານແຕນ','Lanten indigo cloth and bamboo paper'],['ບ້ານນາລານ','Ban Nalan Khmu village','ຍ່າງປ່າ ແລະ ນອນບ້ານກຶມມຸ','Trek and stay with a Khmu village'],['ຕະຫຼາດກາງຄືນຫຼວງນ້ຳທາ','Luang Namtha night market','ທຸກມື້ 16:00–22:00','Daily 16:00–22:00']],
[['ພູສີ','Mount Phousi','328 ຂັ້ນໄດ ເບິ່ງຕາເວັນຕົກ','328 steps to the sunset view'],['ຈອມເພັດ','Chomphet Luang Prabang','ຂ້າມຂອງໄປຍ່າງວັດງຽບໆ 1.5 ຊົ່ວໂມງ','Cross the river for quiet temples, 1.5 hours on foot'],['ຫໍພິພິທະພັນ TAEC','TAEC Luang Prabang','ຊີວິດ ແລະ ຜ້າຊົນເຜົ່າ. ປິດວັນຈັນ','Ethnic arts and life. Closed Mondays'],['ໜອງຂຽວ ແລະ ເມືອງງອຍ','Nong Khiaw','ຈຸດຊົມວິວ ແລະ ເຮືອແມ່ນ້ຳອູ','Viewpoints and boats on the Nam Ou']],
[['ປາກແບ່ງ','Pakbeng','ບ່ອນນອນກາງທາງເຮືອຊ້າ','Overnight stop on the slow boat'],['ຖ້ຳຈອມອອງ','Chom Ong Cave','ຫ່າງເມືອງໄຊປະມານ 45 ກມ. ຍ່າງຈາກບ້ານກຶມມຸ ແລະ ຕ້ອງມີໄກ້','About 45 km from Muang Xay. Walk in from a Khmu village with a guide'],['ຕະຫຼາດເຊົ້າໜອງເໝັງດາ','Nongmengda Morning Market Muang Xay','ຜັກ, ຢາພື້ນເມືອງ ແລະ ເຫັດຫຼາຍຊະນິດ','Local produce, herbs and many kinds of mushroom']],
[['ເມືອງເກົ່າຜົ້ງສາລີ','Phongsaly old town','ເຮືອນໄມ້ຂອງຊາວຫໍ້','Wooden houses of the Hor'],['ຫໍພິພິທະພັນຊົນເຜົ່າ','Phongsaly Museum of Ethnic Groups','ຈັນ–ສຸກ, ພັກທ່ຽງ','Mon–Fri, closed at midday'],['ພູຟ້າ','Phou Fa Phongsaly','ພູສູງ 1,625 ແມັດ ເໜືອຕົວເມືອງ','A 1,625 m hill above town']],
[['ບ້ານຫ້ວຍຫຸນ','Ban Houay Houn','ຊາວກະຕູຕ່ຳຜ້າໃສ່ລູກປັດ','Katu weavers who work beads into cloth'],['ວັດສີມຸງຄຸນ','Wat Simoungkhoun Salavan','ວັດກວ່າ 200 ປີ ທີ່ຖືກລະເບີດໃນ 1972','Over 200 years old, bombed in 1972'],['ທາດອົງແກ້ວ','Ong Keo stupa Salavan','ທາດຫີນ','A stone stupa']],
[['ຫໍໄຕປິດົກ','Hortay Pidok Savannakhet','ໜັງສືໃບລານປະມານ 4,000 ຜູກ, 08:00–17:00','About 4,000 palm-leaf books, 08:00–17:00'],['ເຮືອນຫີນ','Heuan Hin Savannakhet','ທີ່ພັກຄົນເດີນທາງສະໄໝຂະແມ, 08:00–16:00','Khmer-era rest house, 08:00–16:00'],['ພະທາດໂພນ','That Phonh Savannakhet','ເປີດ 08:00–18:00','Open 08:00–18:00'],['ຫໍພິພິທະພັນໄດໂນເສົາ','Dinosaur Museum Savannakhet','ກະດູກທີ່ພົບໃນແຂວງ','Fossils found in the province']],
[['ວັດສີສະເກດ','Wat Si Saket','ພະພຸດທະຮູບປະມານ 6,840 ອົງ','About 6,840 Buddha images'],['ຫໍພະແກ້ວ','Haw Phra Kaew','ເຄີຍເປັນບ່ອນປະດິດສະຖານພະແກ້ວມໍລະກົດ','Once home of the Emerald Buddha'],['ວັດຊຽງຄວນ','Buddha Park Vientiane','ຮູບປັ້ນກວ່າ 200 ອົງ','Over 200 statues'],['ສູນ COPE','COPE Visitor Centre','ເລື່ອງລະເບີດຕົກຄ້າງ. ເຂົ້າຟຣີ','The story of unexploded bombs. Free']],
[['ຈຸດຊົມວິວນ້ຳໄຊ','Nam Xay Viewpoint','ທາງຊັນ ແຕ່ເຫັນທົ່ງນາ ແລະ ພູທົ່ວເມືອງ','Steep, with wide views of rice fields and peaks'],['ຈຸດຊົມວິວຜາເງິນ','Pha Ngern Viewpoint','ຄົນໜ້ອຍກວ່ານ້ຳໄຊ','Fewer people than Nam Xay'],['ຈຸດຊົມວິວຜາໂພກ','Pha Poak Viewpoint','ຍ່າງຈາກໃຈກາງເມືອງໄດ້ ແລະ ຂຶ້ນງ່າຍ','An easy climb you can walk to from town']],
[],
[['ບ້ານຄັນດອນ','Ban Kandone Sekong','ແກະສະຫຼັກໄມ້ ແລະ ເຮືອນຍາວ','Woodcarving and longhouses'],['ຮ້ານຫັດຖະກຳໃນເມືອງເຊກອງ','Sekong handicraft shop','ຜ້າຕ່ຳຂອງຫຼາຍຊົນເຜົ່າ','Cloth from several ethnic groups']],
[['ທົ່ງໄຫຫີນ ຈຸດ 2 ແລະ 3','Plain of Jars Site 2','ໄຫເທິງເນີນ ແລະ ຄົນໜ້ອຍກວ່າ','Hilltop jars and fewer people'],['ບ້ານນາເປຍ','Ban Napia','ຫຼໍ່ບ່ວງຈາກເສດອາລູມິນຽມສົງຄາມ','Spoons cast from wartime aluminium'],['ວັດພຽວັດ','Wat Phiawat Muang Khoun','ພະອົງໃຫຍ່ປີ 1564 ທີ່ລອດສົງຄາມ','A Buddha of 1564 that survived the war'],['ຫໍພິພິທະພັນແຂວງ','Xieng Khouang Provincial Museum','ເປີດໃນປີ 2018','Opened in 2018']]]
const also10={9:[['We Are Lao','https://wearelao.com/oudomxays-top-attractions/']],5:[['We Are Lao','https://wearelao.com/?p=8695']],1:[['Ecotourism Laos','https://www.ecotourismlaos.com/activities/act_handicrafts']],14:[['The Travel Scribes','https://thetravelscribes.com/vang-vieng-viewpoint/'],['Culture Trip','https://theculturetrip.com/asia/laos/vang-vieng/articles/11-must-visit-attractions-in-vang-vieng-laos']],16:[['Discover Laos Today','https://discoverlaos.today/sekong/thing-to-do/shop-for-handcrafted-textiles']],4:[['Wikivoyage','https://en.wikivoyage.org/wiki/Bolaven_Plateau']]}
function extra10(i){
 const n11=count11(i)
 const link=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+', '+P[i][1]+', Laos')
 return (n11?`<button class="ppl11" onclick="people(${i})"><b>${t('ຫາຄົນຂັບ, ໄກ້ ຫຼື ຮ້ານໃນແຂວງນີ້','Drivers, guides and shops here')}</b><small>${t(n11+' ບ່ອນທີ່ຕິດຕໍ່ໄດ້',n11===1?'1 contact':n11+' contacts')}</small></button>`:'')+(places10[i].length?`<h3 class="h10">${t('ບ່ອນອື່ນທີ່ຄວນແວ່','More places to see')}</h3><ul class="pl10">${places10[i].map(p=>`<li><a target="_blank" rel="noopener" href="${link(p[1])}">${en?p[1]:p[0]}</a><span>${p[2+(+en)]}</span></li>`).join('')}</ul>`:'')+(page10[i]||also10[i]?src10(...(page10[i]?[['Tourism Laos',TL+page10[i]]]:[]),...(also10[i]||[])):'')
}
const themes10=[
[['ວັດ ແລະ ເມືອງເກົ່າ','Temples and old towns'],[[8,'ຫຼວງພະບາງ, ເມືອງມໍລະດົກໂລກ','Luang Prabang, a World Heritage town'],[4,'ວັດພູ, ຈຳປາສັກ','Vat Phou, Champasak'],[12,'ເມືອງເກົ່າສະຫວັນນະເຂດ','Savannakhet old town'],[13,'ວັດສີສະເກດ, ວຽງຈັນ','Wat Si Saket, Vientiane']]],
[['ຖ້ຳ ແລະ ພູຫີນປູນ','Caves and karst'],[[6,'ກອງລໍ, ຖ້ຳແມ່ນ້ຳຍາວ 7.5 ກມ','Kong Lor, a 7.5 km river cave'],[14,'ວັງວຽງ','Vang Vieng'],[5,'ຖ້ຳວຽງໄຊ','Vieng Xai wartime caves']]],
[['ນ້ຳຕົກ ແລະ ກາເຟ','Waterfalls and coffee'],[[8,'ຕາດກວາງຊີ','Kuang Si'],[4,'ຕາດຟານ ແລະ ຕາດເຍືອງ','Tad Fane and Tad Yuang'],[11,'ຕາດເລາະ','Tad Lo']]],
[['ຜ້າ ແລະ ຫັດຖະກຳ','Weaving and crafts'],[[8,'ບ້ານຜານົມ ແລະ ຊ້າງຄ້ອງ','Ban Phanom and Xang Khong'],[5,'ຜ້າໄໝຊຳໃຕ້','Silk of Xam Tai'],[11,'ຜ້າກະຕູ','Katu cloth'],[7,'ຄາມ ແລະ ເຈ້ຍຂອງລານແຕນ','Lanten indigo and paper']]],
[['ຊີວິດໃນບ້ານ','Village life'],[[7,'ຍ່າງປ່ານ້ຳຫ້າ','Nam Ha treks'],[10,'ຊາບ້ານກໍແມນ','Tea at Ban Komaen'],[4,'ໂຮມສະເຕດອນໂຄ','Homestay on Don Kho'],[3,'ຫໍເບິ່ງຊ້າງບ້ານນາ','Ban Na elephant tower']]],
[['ປະຫວັດສົງຄາມ','War history'],[[17,'ທົ່ງໄຫຫີນ ແລະ ບ້ານນາເປຍ','Plain of Jars and Ban Napia'],[5,'ຖ້ຳວຽງໄຊ ມີສຽງບັນຍາຍ 18 ຈຸດ','Vieng Xai, an 18-stop audio tour'],[13,'ສູນ COPE','COPE Visitor Centre']]]]
// short posts by the site's own team; every fact is also in the guide with its source
function team10(){return [
 [8,1,'0.jpg','ໄປຕາດກວາງຊີບໍ່ຕ້ອງເໝົາລົດກໍໄດ້! ມີລົດລວມຈາກສວນທາດຫຼວງ ໄປກັບ 90,000 ₭ (ລາຄາເດືອນຕຸລາ 2025). ໄປຮອບເຊົ້າ ຄົນຈະໜ້ອຍກວ່າ.','You don’t need a private car to Kuang Si. A shared bus from That Luang Park costs 90,000 ₭ return (October 2025 price). Take an early one to beat the crowds.','guide7(4,8)'],
 [14,1,'2.jpg','ຢາກເຫັນວັງວຽງຈາກເທິງພູ ແຕ່ບໍ່ມັກຄົນຫຼາຍ? ລອງຂຶ້ນຜາເງິນແທນນ້ຳໄຊ.','Want the Vang Vieng view without the crowd? Try Pha Ngern instead of Nam Xay.',"visit('map',at(14))"],
 [13,1,'','ທາດຫຼວງປິດວັນຈັນ ແລະ ປິດພັກທ່ຽງ. ຖ້າມາຮອດຕອນນັ້ນ ໄປວັດສີສະເກດກ່ອນກໍດີ.','That Luang closes on Mondays and at lunchtime. If you arrive then, go to Wat Si Saket first.','guide7(8,13)'],
 [17,1,'','ໄປທົ່ງໄຫຫີນ ໃຫ້ຍ່າງໃນຝັ່ງສີຂາວຂອງຫຼັກ MAG ສະເໝີ. ຝັ່ງສີແດງອາດຍັງມີລະເບີດຢູ່.','At the Plain of Jars, always walk on the white side of the MAG markers. The red side may still hold bombs.',"visit('map',at(17))"],
 [8,3,'','ປີ້ລົດໄຟຊື້ໄດ້ກ່ອນ 7 ມື້ ແລະ ໝົດໄວຊ່ວງບຸນ. ຕັ້ງໂມງປຸກໄວ້ແລ້ວຊື້ໃນແອັບ LCR Ticket.','Train tickets open 7 days ahead and sell out around festivals. Set an alarm and use the LCR Ticket app.','guide7(4,8)']
].map(([i,k,pic,a,b,go],j)=>({id:j+1,a:'painamlao',i,k,pic,text:t(a,b),go}))}
// [picture, Lao, English, Lao detail, English detail, action]
const quick11=[
['boun','ຫາກໍມາເທື່ອທຳອິດ','First time here','ວີຊາ, ເງິນ ແລະ ເດືອນທີ່ດີ','Visas, money and when to come','guide7(2,cur)'],
['route','ມີເວລາ 3–5 ມື້','I have 3–5 days','ແຜນທ່ຽວພ້ອມເວລາລົດໄຟ','Ready plans with train times','guide7(1,cur)'],
['niao','ຢາກໄປບຸນ','I want a festival','ເດືອນນີ້ມີບຸນຫຍັງ','What’s on this month',"visit('events')"],
['naka','ຫາຄົນຂັບ ຫຼື ໄກ້','I need a driver or guide','ເບີທີ່ໂທໄດ້ເລີຍ','Numbers you can call',"visit('contacts')"],
['champa','ຫາກໍຍ້າຍມາຢູ່','I just moved here','ເຮືອນ, ຊິມ, ໂຮງໝໍ ແລະ ໝູ່','Home, SIM, doctor, friends',"visit('expats','','#life')"]]
// the 5-day plan's three train stops
const route14=()=>`<svg viewBox="0 -14 330 132" aria-hidden="true"><path d="M26 84C78 84 92 40 150 46S232 84 300 32" fill="none" stroke="#fffef9" stroke-width="13" stroke-linecap="round"/><path d="M26 84C78 84 92 40 150 46S232 84 300 32" fill="none" stroke="#a8401a" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/>${[[26,84,26,112,'start',['ວຽງຈັນ','Vientiane'],-14],[150,46,150,24,'middle',['ວັງວຽງ','Vang Vieng'],0],[300,32,322,11,'end',['ຫຼວງພະບາງ','Luang Prabang'],0]].map(([x,y,X,Y,a,n,d])=>`<circle cx="${x}" cy="${y}" r="8" fill="#fffef9" stroke="#a8401a" stroke-width="5"/><text x="${X+d}" y="${Y}" text-anchor="${a}">${lo9(n)}</text>`).join('')}</svg>`
// card backdrops, each about its own card: karst and sun, the train's hills, a festival stupa with flags, the river, champa flowers
function art14(k){
 const petal='M0 0C-13-14-26-30-23-47C-20-62 1-67 13-55C25-43 17-20 0 0Z'
 const flower=(x,y,s,r,o)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})" opacity="${o}" fill="#fff3e4" stroke="#f0b596" stroke-width="3">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="${petal}"/>`).join('')}<circle r="9" fill="#f4bd55" stroke="none"/></g>`
 const wave=(y,c)=>`<path fill="${c}" d="M-20 ${y}q25-15 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0V220H-20Z"/>`
 const a={
  boun:`<circle cx="300" cy="78" r="62" fill="#fbe7b2"/><path fill="#a9c6e2" d="M-10 190V150C30 146 42 92 66 90S96 128 112 126 140 70 166 68 200 124 222 126 262 84 288 86 330 118 350 112 380 96 420 104V190Z"/><path fill="#8fb5d3" d="M-10 200V166C30 150 60 138 96 150S150 176 190 160 270 132 316 146 380 160 420 144V200Z"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8" d="M198 30q8-9 15 0q8-9 15 0M206 54q6-7 11 0q6-7 11 0"/>`,
  route:`<path fill="#e8c886" d="M-10 190V120C40 100 70 74 104 84S160 122 196 108 262 52 300 58 370 92 420 78V190Z"/><path fill="#dcb469" d="M-10 200V150C50 134 100 146 150 152S250 126 300 134 380 152 420 140V200Z"/>`,
  niao:`<g fill="#f1cd7c"><path d="M196 190V160H416V190ZM214 162V146H398V162ZM234 148V130H378V148Z"/><path d="M252 132C250 108 284 104 288 78H324C328 104 362 108 360 132Z"/><path d="M286 80C284 66 298 60 301 40L306 6 311 40C314 60 328 66 326 80Z"/>${[222,246,270,342,366,390].map(x=>`<path d="M${x-8} 148 ${x} 120 ${x+8} 148Z"/>`).join('')}</g><g fill="none" stroke="#c98a2b" stroke-width="2"><path d="M306 20Q262 74 170 84M306 20Q350 60 420 62"/></g>${[[286,43,'#c8452d',34],[263,60,'#fffaf0',28],[238,72,'#2f8f6b',18],[211,79,'#c8452d',10],[184,83,'#fffaf0',5],[330,40,'#fffaf0',-34],[354,53,'#c8452d',-20],[380,60,'#2f8f6b',-8]].map(([x,y,c,a])=>`<path transform="translate(${x} ${y}) rotate(${-a})" fill="${c}" d="M-8 0H8L0 17Z"/>`).join('')}`,
  naka:wave(104,'#b3dcc9')+wave(126,'#97cdb7')+wave(149,'#7dbda5')+'<path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75" d="M34 141q10-6 20 0t20 0M150 164q10-6 20 0t20 0M206 118q10-6 20 0t20 0"/>',
  champa:flower(214,122,.62,12,.95)+flower(150,164,.44,50,.9)+flower(386,40,.6,30,.95)+flower(268,26,.36,64,.85)+flower(92,140,.24,20,.8)
 }[k]
 return `<svg class="bg14" viewBox="0 0 400 176" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${a}</svg>`
}
// woven diamonds, drawn here because no picture of Lao cloth is available
const weave14='<svg aria-hidden="true" width="100%" height="100%"><defs><pattern id="wv14" width="72" height="72" patternUnits="userSpaceOnUse"><path fill="#7d2233" d="M0 0h72v72H0z"/><g fill="none" stroke-width="4"><path stroke="#f0b437" d="M36 4 68 36 36 68 4 36Z"/><path stroke="#f7e9c9" d="M36 16 56 36 36 56 16 36Z"/><path stroke="#f0b437" d="M-12 0 0-12 12 0 0 12ZM60 0 72-12 84 0 72 12ZM-12 72 0 60 12 72 0 84ZM60 72 72 60 84 72 72 84Z"/></g><path fill="#f7e9c9" d="M36 28 44 36 36 44 28 36Z"/></pattern></defs><path fill="url(#wv14)" d="M0 0h2000v900H0z"/></svg>'
const lead14=[()=>'url(1.jpg) center 60%/cover',()=>pic9(6),()=>pic9(8),null,()=>pic9(7),()=>pic9(17)]
const go14=i=>`scrollTo({top:0,behavior:'smooth'});pick(${i})`
function drawThemes10(){
 if(!$('#themes'))return
 $('#themes').innerHTML=`<h2>${t('ໃຫ້ເຮົາຊ່ວຍຫຍັງດີ?','How can we help?')}</h2><div class="ask14">${quick11.map(([k,a,b,c,e,f])=>`<button class="${k}" onclick="${f}"><span><b>${t(a,b)}</b><small>${t(c,e)}</small></span>${art14(k)}${k==='route'?route14():`<img src="map3d/${k}-full.webp" alt="" loading="lazy">`}</button>`).join('')}</div><h2>${t('ເຈົ້າມັກແບບໃດ?','What do you like?')}</h2><div class="like14">${themes10.map(([n,l],x)=>{
  const pic=lead14[x],rest=pic?l.slice(1):l,[i,a,b]=l[0]
  return `<article>${pic?`<button class="top14" onclick="${go14(i)}"><i style="background:${pic()}"></i><span><h3>${lo9(n)}</h3>${t(a,b)}</span></button>`:`<div class="top14"><i>${weave14}</i><span><h3>${lo9(n)}</h3></span></div>`}<p>${rest.map(([i,a,b])=>{const m=t(a,b),p=P[i][+en];return `<button onclick="${go14(i)}">${m}${m.includes(p)||p.includes(m.split(', ').pop())?'':` <small>${p}</small>`}</button>`}).join('')}</p></article>`}).join('')}</div>`
}

/* ---------- Events page ---------- */
// [month label, name, meaning, what a visitor sees]
const heet10=[
[['ຈຽງ (ທັນວາ)','1st month (Dec)'],['ບຸນເຂົ້າກຳ','Boun Khao Kam'],['ພະສົງຢູ່ກຳ ແລະ ສະແດງອາບັດ','Monks spend time in retreat and confession'],['ມື້ງຽບໆຢູ່ວັດ. ທຳບຸນຕອນເຊົ້າໄດ້','A quiet time. Morning merit-making is open to all']],
[['ຍີ່ (ມັງກອນ)','2nd month (Jan)'],['ບຸນຄູນລານ','Boun Khoun Lan'],['ສູ່ຂວັນເຂົ້າຫຼັງເກັບກ່ຽວ','Blessing the rice after harvest'],['ກອງເຂົ້າໃນບ້ານ. ເມືອງພຽງ ໄຊຍະບູລີ ມີຊື່ສຽງ','Rice piled high in villages. Phieng district, Xayaboury, is known for it']],
[['ສາມ (ກຸມພາ)','3rd month (Feb)'],['ບຸນເຂົ້າຈີ່','Boun Khao Jee'],['ຖວາຍເຂົ້າຈີ່ ຫຼັງມາຄະບູຊາ','Grilled rice offered after Makha Bousa'],['ເຂົ້າຈີ່ຮ້ອນຢູ່ວັດແຕ່ເຊົ້າ. ບຸນວັດພູກໍຢູ່ເດືອນນີ້','Hot rice cakes at temples at dawn. Vat Phou festival falls now too']],
[['ສີ່ (ມີນາ)','4th month (Mar)'],['ບຸນພະເວດ','Boun Phavet'],['ຟັງເທດເລື່ອງພະເວດສັນດອນໝົດມື້','The story of Prince Vessantara is read all day'],['ແຕ່ລະວັດຈັດຄົນລະມື້. ຖາມວັດໃກ້ທີ່ພັກ','Each temple picks its own day. Ask near where you stay']],
[['ຫ້າ (ເມສາ)','5th month (Apr)'],['ບຸນປີໃໝ່ລາວ','Pi Mai Lao'],['ສົງພະ, ຫົດນ້ຳຂໍພອນ ແລະ ຂຶ້ນປີໃໝ່','Bathing Buddha images, water blessings and the new year'],['ທຸກຄົນປຽກ. ຫຼວງພະບາງມີຂະບວນນາງສັງຂານ','Everyone gets wet. Luang Prabang holds the Nang Sangkhane parade']],
[['ຫົກ (ພຶດສະພາ)','6th month (May)'],['ບຸນບັ້ງໄຟ','Boun Bang Fai'],['ຈູດບັ້ງໄຟຂໍຝົນກ່ອນລະດູນາ','Rockets ask for rain before planting'],['ຢືນໄກຈາກບ່ອນຈູດ ແລະ ຟັງຄົນຈັດງານ','Stand well back from the launch and follow the organisers']],
[['ເຈັດ (ມິຖຸນາ)','7th month (Jun)'],['ບຸນຊຳຮະ','Boun Samha'],['ລ້ຽງຜີຮັກສາບ້ານ ແລະ ເມືອງ','Offerings to village and town spirits'],['ເປັນພິທີຂອງຄົນບ້ານ. ເຂົ້າຮ່ວມເມື່ອຖືກເຊີນ','A local rite. Join only when invited']],
[['ແປດ (ກໍລະກົດ)','8th month (Jul)'],['ບຸນເຂົ້າພັນສາ','Khao Phansa'],['ເລີ່ມຈຳພັນສາ 3 ເດືອນ','Start of the three-month rains retreat'],['ຕັກບາດ ແລະ ຖວາຍທຽນ. ງານແຕ່ງຈະຢຸດພັກ','Alms and candles. Weddings pause until it ends']],
[['ເກົ້າ (ສິງຫາ)','9th month (Aug)'],['ບຸນຫໍ່ເຂົ້າປະດັບດິນ','Khao Padap Din'],['ວາງຫໍ່ເຂົ້າໃຫ້ຜູ້ລ່ວງລັບກ່ອນແຈ້ງ','Food parcels for the dead before sunrise'],['ຫຼວງພະບາງຊ່ວງເຮືອໃນນ້ຳຄານ','Boat races on the Nam Khan in Luang Prabang']],
[['ສິບ (ກັນຍາ)','10th month (Sep)'],['ບຸນຫໍ່ເຂົ້າສະຫຼາກ','Khao Salak'],['ຖວາຍກະຕ່າໂດຍຈັບສະຫຼາກ','Baskets given to monks by drawing lots'],['ເບິ່ງຄອບຄົວແຕ່ງກະຕ່າຢູ່ວັດ','Families bring decorated baskets to the temple']],
[['ສິບເອັດ (ຕຸລາ)','11th month (Oct)'],['ບຸນອອກພັນສາ','Ok Phansa'],['ສິ້ນສຸດພັນສາ ແລະ ຂອບໃຈແມ່ນ້ຳ','End of the retreat and thanks to the river'],['ໄຫຼເຮືອໄຟຫຼວງພະບາງ ແລ້ວຊ່ວງເຮືອວຽງຈັນ','Fire boats in Luang Prabang, then races in Vientiane']],
[['ສິບສອງ (ພະຈິກ)','12th month (Nov)'],['ບຸນກະຖິນ ແລະ ທາດຫຼວງ','Kathin and That Luang'],['ຖວາຍຜ້າ ແລະ ນະມັດສະການທາດຫຼວງ','Robes for monks and worship at That Luang'],['ແຫ່ປາສາດເຜິ້ງ ແລ້ວຕັກບາດໃຫຍ່ຕອນເຊົ້າ','Wax castle parade, then a mass almsgiving at dawn']]]
const market10=[[8,['ຕະຫຼາດກາງຄືນຫຼວງພະບາງ','Luang Prabang night market'],'17:00–22:00'],[13,['ຕະຫຼາດກາງຄືນແຄມຂອງ','Vientiane riverside night market'],'17:00–22:00'],[13,['ຕະຫຼາດເຊົ້າ','Talat Sao'],'07:00–17:00'],[7,['ຕະຫຼາດເຊົ້າເມືອງສິງ','Muang Sing morning market'],'07:00–08:00'],[7,['ຕະຫຼາດກາງຄືນຫຼວງນ້ຳທາ','Luang Namtha night market'],'16:00–22:00'],[3,['ຕະຫຼາດອິນດູຈີນ ປາກຊັນ','Indochina Market, Paksan'],'04:00–18:00']]
const pics15=['retreat','rice','khaojee','phavet','pimai','rocket','shrine','candle','parcel','basket','fireboat','thatluang']
const tips15=[
['<b>ນຸ່ງຖື:</b> ປົກບ່າ ແລະ ຫົວເຂົ່າ. ຜູ້ຍິງນຸ່ງສິ້ນໄດ້, ຄົນລາວຈະດີໃຈ.','<b>Dress:</b> cover shoulders and knees. Women are welcome to wear a sinh.'],
['<b>ຕັກບາດ:</b> ຖອດເກີບ ແລະ ໝວກ. ວາງຂອງໃສ່ບາດ ໂດຍບໍ່ໃຫ້ມືຖືກບາດ ຫຼື ພະ.','<b>Alms:</b> take off shoes and hats. Place food without touching the bowl or the monk.'],
['<b>ປີໃໝ່:</b> ບໍ່ຫົດນ້ຳໃສ່ພະ, ຄົນເຖົ້າ ຫຼື ຄົນຂີ່ລົດຈັກ. ໃສ່ໂທລະສັບໃນຖົງກັນນ້ຳ.','<b>Pi Mai:</b> never throw water at monks, elders or people on motorbikes. Keep your phone in a dry bag.'],
['<b>ຟ້ອນລຳວົງ:</b> ຖ້າຖືກເຊີນ ອອກໄປຟ້ອນໄດ້ເລີຍ. ຄູ່ຟ້ອນບໍ່ຈັບຕົວກັນ.','<b>Lamvong:</b> if invited, step in. Partners do not touch.'],
['<b>ຖ່າຍຮູບ:</b> ຂໍກ່ອນຖ່າຍຄົນ ແລະ ບໍ່ໃຊ້ແຟລດໃນພິທີ.','<b>Photos:</b> ask people first and keep the flash off during ceremonies.'],
['<b>ຈອງກ່ອນ:</b> ຫ້ອງພັກເຕັມໄວໃນປີໃໝ່ລາວ, ອອກພັນສາ ແລະ ບຸນທາດຫຼວງ.','<b>Book early:</b> rooms fill for Pi Mai, Ok Phansa and That Luang.']]
const tipart15=[
'<path fill="#c8452d" d="M22 14 38 8H58L74 14 82 34 68 40V48H28V40L14 34Z"/><path fill="#7d2233" d="M28 50H68L74 92H22Z"/><path fill="#f0b437" d="M23.500 78H72.500L74 88H22.500Z"/>',
'<path fill="#e39a2d" d="M14 44H82Q82 84 48 84T14 44Z"/><path fill="#b97717" d="M10 38H86V48H10Z"/><path fill="#fffaf0" d="M24 38Q26 18 48 18T72 38Z"/>',
'<path fill="#4fa9c4" d="M48 8C68 38 74 50 74 62A26 26 0 0 1 22 62C22 50 28 38 48 8Z"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M36 62Q36 74 48 76"/>',
'<circle cx="32" cy="22" r="10" fill="#7b4a2c"/><circle cx="68" cy="22" r="10" fill="#7b4a2c"/><path fill="#2f8f6b" d="M20 36H44L50 88H14Z"/><path fill="#c8452d" d="M56 36H80L86 88H50Z"/><path fill="none" stroke="#7b4a2c" stroke-width="5" stroke-linecap="round" d="M22 42 6 28M78 42 94 28"/>',
'<path fill="#24564a" d="M10 30H30L36 20H60L66 30H86V80H10Z"/><circle cx="48" cy="54" r="18" fill="#fffaf0"/><circle cx="48" cy="54" r="10" fill="#4fa9c4"/><circle cx="76" cy="40" r="4" fill="#f0b437"/>',
'<path fill="#8d5f3a" d="M8 26H16V84H8ZM80 58H88V84H80Z"/><path fill="#c8452d" d="M16 52H88V72H16Z"/><path fill="#fffaf0" d="M20 38H42V52H20Z"/><path fill="#f7e6b8" d="M70 8A15 15 0 1 0 84 30 13 13 0 0 1 70 8Z"/>']
let pick15=(new Date(today9).getUTCMonth()+1)%12
function heetPick15(j){pick15=j;drawHeet10();$(`.he15 [data-j="${j}"]`)?.focus({preventScroll:true})}
function drawHeet10(){
 if(!$('#heet'))return
 const now=(new Date(today9).getUTCMonth()+1)%12,h=heet10[pick15],k=pics15[pick15],A=art15[k],x=$('.he15')?.scrollLeft||0
 const clock=new Date(Date.now()+7*36e5),hr=clock.getUTCHours()+clock.getUTCMinutes()/60
 $('#heet').innerHTML=`<h2>${t('ຮີດສິບສອງ: ທຸກເດືອນມີບຸນ','Heet Sipsong: a festival for every month')}</h2><p>${t('ກົດເດືອນໃດກໍໄດ້. ຄົນລາວນັບເດືອນຕາມດວງຈັນ, ເດືອນສາກົນຈຶ່ງເປັນພຽງປະມານ.','Tap any month. Lao months follow the moon, so the calendar months are approximate.')}</p>
<div class="now15${A[2]?' dark':''}" style="background:${A[0]}">${pic15(k)}<div><small>${t('ເດືອນ','')}${lo9(h[0])}${pick15===now?t(', ດຽວນີ້',', now'):''}</small><h3>${lo9(h[1])}</h3><p><b>${lo9(h[2])}.</b> ${lo9(h[3])}.</p></div></div>
<div class="he15" role="group" aria-label="${t('ເລືອກເດືອນ','Choose a month')}">${heet10.map((h,j)=>`<button data-j="${j}" aria-pressed="${pick15===j}" onclick="heetPick15(${j})"><i style="background:${art15[pics15[j]][0]}">${pic15(pics15[j],'172 0 166 150','xMidYMax')}</i><b>${lo9(h[1])}</b><small>${lo9(h[0]).replace(/^.*\((.*)\)$/,'$1')}</small></button>`).join('')}</div>
${src10([t('ວິກິພີເດຍລາວ','Lao Wikipedia'),'https://lo.wikipedia.org/wiki/ຮີດສິບສອງຄອງສິບສີ່'],['Tourism Laos',TL+'2023/09/21/twelve-annual-festival-highlights-that-showcase-the-rich-heritage-of-laos/'])}
<h2 class="big15">${t('ໄປບຸນເທື່ອທຳອິດ? ຮູ້ໄວ້ແດ່','First festival? Good to know')}</h2><ul class="tip15">${tips15.map((x,j)=>`<li><svg viewBox="0 0 96 96" aria-hidden="true">${tipart15[j]}</svg><p>${lo9(x).replace(/:<\/b> (.)/,(_,c)=>'</b> '+c.toUpperCase())}</p></li>`).join('')}</ul>
<h2 class="big15">${t('ຕະຫຼາດໄປໄດ້ທຸກມື້','Markets you can visit any day')}</h2><p>${t('ແຖບສີແມ່ນໂມງເປີດ. ເສັ້ນແດງແມ່ນໂມງຢູ່ລາວດຽວນີ້.','The coloured bar shows opening hours. The red line is the time in Laos now.')}</p>
<ul class="mk15">${market10.map(([i,n,h])=>{const [a,b]=h.split('–').map(v=>+v.slice(0,2)+v.slice(3)/60),on=hr>=a&&hr<b,night=a>=16;return `<li><button onclick="visit('map',at(${i}))"><b>${lo9(n)}</b><small>${P[i][+en]}</small></button><div class="day15" aria-hidden="true"><i class="${night?'night':''}" style="left:${a/.24}%;width:${(b-a)/.24}%"></i><u style="left:${hr/.24}%"></u></div><time>${h}</time><em class="${on?'on':''}">${on?t('ຢູ່ໃນໂມງເປີດ','Open hours now'):t('ນອກໂມງເປີດ','Outside hours')}</em></li>`}).join('')}</ul>${src10(['Tourism Laos',TL])}
<div class="off15"><h2>${t('ມື້ໃດຫ້ອງການປິດ? (2027)','When are offices closed? (2027)')}</h2><p>${t('1 ມັງກອນ, 8 ມີນາ, 14–16 ເມສາ, 1 ພຶດສະພາ ແລະ 2 ທັນວາ. ມື້ພັກຊົດເຊີຍປະກາດໃກ້ວັນ.','1 January, 8 March, 14–16 April, 1 May and 2 December. Substitute days are announced closer to the date.')}</p>${src10(['Office Holidays','https://www.officeholidays.com/countries/lao/2027'])}</div>`
 const r=$('.he15');r.scrollLeft=x||r.children[pick15].offsetLeft-r.offsetLeft-r.clientWidth/3
}

/* ---------- Expats page: living in Laos ---------- */
const week10=[
['ກວດວັນທີໃນກາປະທັບເຂົ້າເມືອງ ແລະ ຖ່າຍຮູບໜັງສືຜ່ານແດນເກັບໄວ້','Check the date on your entry stamp and photograph your passport'],
['ຊື້ຊິມໃນຊື່ຕົນເອງ ດ້ວຍໜັງສືຜ່ານແດນ','Buy a SIM in your own name, with your passport'],
['ຕິດຕັ້ງ LOCA ເພື່ອເອີ້ນລົດ ແລະ ຈ່າຍ QR','Install LOCA for rides and QR payments'],
['ບັນທຶກເບີສຸກເສີນ ແລະ ໂຮງໝໍໃກ້ບ້ານ','Save the emergency numbers and your nearest hospital'],
['ແຈ້ງທີ່ຢູ່ກັບສະຖານທູດຂອງຕົນ','Register your address with your embassy'],
['ໄປນັດພົບໜຶ່ງຄັ້ງໃນປະຕິທິນຂ້າງເທິງ','Go to one meetup from the calendar above'],
['ຮຽນຄຳລາວ 10 ຄຳ ແລ້ວໃຊ້ຢູ່ຕະຫຼາດ','Learn ten Lao words and use them at the market']]
let done10=read('week10',[])
function tick10(k,on){done10=on?[...new Set([...done10,k])]:done10.filter(x=>x!==k);save('week10',done10);$('#n10').textContent=done10.length+'/7'}
const hosp10=[['Alliance International Medical Centre',['ວຽງຈັນ','Vientiane'],'+856 21 513 095','+856 20 5552 9711',1],['Kasemrad International Hospital',['ວຽງຈັນ','Vientiane'],'+856 21 833 333','1661',0],['Mahosot Hospital',['ວຽງຈັນ','Vientiane'],'+856 21 214 018','+856 21 214 024',1],['Mittaphab (Friendship) Hospital',['ວຽງຈັນ','Vientiane'],'+856 21 710 663','+856 21 561 314',1],['Luang Prabang Provincial Hospital',['ຫຼວງພະບາງ','Luang Prabang'],'+856 71 254 027','+856 30 5715 738',1],['Champasak Provincial Hospital',['ປາກເຊ','Pakse'],'+856 31 212 018','+856 30 5785 709',1],['Savannakhet Provincial Hospital',['ສະຫວັນນະເຂດ','Savannakhet'],'+856 41 212 231','',1]]
const tel10=n=>n?`<a href="tel:${n.replace(/ /g,'')}">${n}</a>`:'–'
function drawLife10(){
 if(!$('#life'))return
 const G='https://www.gov.uk/foreign-travel-advice/laos/',X='https://www.expat.com/en/guide/asia/laos/vientiane'
 $('#life').innerHTML=`<h2 class="big10">${t('ຢູ່ລາວໃຫ້ສະບາຍ','Settling in, step by step')}</h2>
<div class="sos10">${[['1191',['ຕຳຫຼວດ','Police'],'police'],['1195',['ລົດໂຮງໝໍ','Ambulance'],'amb'],['1190',['ດັບເພີງ','Fire'],'flame'],['021 251 128',['ຕຳຫຼວດທ່ອງທ່ຽວ, ວຽງຈັນ','Tourist police, Vientiane'],'police']].map(([n,l,k])=>`<a href="tel:${n.replace(/ /g,'')}">${pic16(k)}<span><b>${n}</b>${lo9(l)}</span></a>`).join('')}</div>
<p class="muted">${t('ສາຍດ່ວນອາດບໍ່ມີຄົນເວົ້າອັງກິດ. ໂທຫາໂຮງໝໍໂດຍກົງມັກໄວກວ່າ.','Hotline staff may not speak English. Calling a hospital directly is often quicker.')}</p>
<div class="wk18"><h3>${t('ອາທິດທຳອິດ ເຮັດເທື່ອລະຢ່າງ','Your first week, one thing at a time')} <span id="n10">${done10.length}/7</span></h3><ol>${week10.map((x,k)=>`<li><label><input type="checkbox" ${done10.includes(k)?'checked':''} onchange="tick10(${k},this.checked)">${pic16(['before','sim','tuk','help','form','people','phrases'][k],'c'+k%5)}<span>${lo9(x)}</span></label></li>`).join('')}</ol></div>
<h2 class="big15">${t('ຖາມກັນເລື້ອຍໆ','Questions people ask')}</h2><div class="two10 life10"><div>
${fold10(t('ຢາກຢູ່ຕໍ່ ເຮັດແນວໃດ?','How do I stay longer?'),list10([
['<b>ທ່ອງທ່ຽວ:</b> 30 ວັນ, ຕໍ່ໄດ້ 2 ຄັ້ງ ຄັ້ງລະບໍ່ເກີນ 30 ວັນ. ຄົນທີ່ຍົກເວັ້ນວີຊາຕໍ່ບໍ່ໄດ້.','<b>Tourist:</b> 30 days, extendable twice by up to 30 days each. Visa-exempt stays cannot be extended.'],
['<b>ຄ່າຕໍ່:</b> ປະມານ 20,000 ₭ ຕໍ່ມື້ ບວກຄ່າບໍລິການ. ແຕ່ລະແຫຼ່ງບອກບໍ່ຄືກັນ, ຖາມຫ້ອງການກວດຄົນເຂົ້າເມືອງ.','<b>Extension fee:</b> roughly 20,000 ₭ a day plus a service charge. Sources differ, so ask the immigration office.'],
['<b>ເຮັດວຽກ (LA-B2):</b> ຕ້ອງມີນາຍຈ້າງທີ່ຈົດທະບຽນໃນລາວ, ໃບອະນຸຍາດເຮັດວຽກ ແລະ ບັດພັກເຊົາ.','<b>Work (LA-B2):</b> needs an employer registered in Laos, a work permit and a stay permit.'],
['<b>ລົງທຶນ (NI-B2):</b> ສຳລັບຜູ້ລົງທຶນໃນບໍລິສັດທີ່ຈົດທະບຽນໃນລາວ.','<b>Investor (NI-B2):</b> for people investing in a company registered in Laos.'],
['<b>ບຳນານ:</b> ບໍ່ພົບວີຊາບຳນານໂດຍສະເພາະ.','<b>Retirement:</b> we found no dedicated retirement visa.'],
['<b>ຢູ່ເກີນ:</b> ມີຄ່າປັບລາຍວັນ. ເກີນດົນອາດຖືກປັບ $2,000, ສົ່ງກັບ ແລະ ຫ້າມເຂົ້າອີກ.','<b>Overstaying:</b> there is a daily fine. Long overstays can mean a $2,000 fine, deportation and a ban.']])+src10(['GOV.UK',G+'entry-requirements'],['Fragomen','https://www.fragomen.com/countries/Laos.html'],['Expat.com',X,['(ທັນວາ 2025)','(Dec 2025)']],['Hobo Maps','https://hobomaps.com/LaosVisaExtensionInfo.html'],['Visa Traveler','https://www.visatraveler.com/visa/laos-visa-extension/']),0,'before')}
${fold10(t('ເຊົ່າເຮືອນໃນວຽງຈັນ ເທົ່າໃດ?','What does a home in Vientiane cost?'),`<div class="meal16 rent18">${[['hotel',t('ຫ້ອງນອນດຽວ, ກາງເມືອງ','One bedroom, centre'),'$260–600'],['hotel',t('ອາພາດເມັນ 3 ຫ້ອງນອນ','Three-bedroom flat'),'$800–1,100'],['guest',t('ເຮືອນ 3 ຫ້ອງນອນ ມີສວນ','Three-bedroom house with garden'),'$1,000–1,800']].map(([k,a,b])=>`<div>${pic16(k)}<small>${a}</small><b>${b}</b></div>`).join('')}</div><p>${t('ລາຄາຕໍ່ເດືອນ.','Prices per month.')}</p>`+list10([
['<b>ເຂດທີ່ຄົນຕ່າງປະເທດຢູ່ຫຼາຍ:</b> ສີສັດຕະນາກ (ສະຖານທູດ), ຈັນທະບູລີ (ແຄມຂອງ), ສີໂຄດຕະບອງ (ໃກ້ສະໜາມບິນ) ແລະ ໄຊເສດຖາ (ໃກ້ໂຮງຮຽນ).','<b>Popular areas:</b> Sisattanak (embassies), Chanthabouly (riverside), Sikhottabong (near the airport) and Xaysettha (near schools).'],
['<b>ສັນຍາ:</b> ມັກເປັນ 6–12 ເດືອນ. ເຈົ້າຂອງຫຼາຍຄົນຂໍຈ່າຍລ່ວງໜ້າ 6–12 ເດືອນ ຫຼື ມັດຈຳ 2–3 ເດືອນ.','<b>Lease:</b> usually 6–12 months. Many owners ask for 6–12 months up front or a 2–3 month deposit.'],
['<b>ກ່ອນເຊັນ:</b> ໃຫ້ຄົນອ່ານລາວໄດ້ກວດສັນຍາ ແລະ ຖ່າຍຮູບຫ້ອງໄວ້.','<b>Before signing:</b> have someone read the Lao contract and photograph the rooms.'],
['<b>ທີ່ດິນ:</b> ຄົນຕ່າງປະເທດເປັນເຈົ້າຂອງບໍ່ໄດ້ ແຕ່ເຊົ່າໄລຍະຍາວໄດ້.','<b>Land:</b> foreigners cannot own it but can take a long lease.']])+src10(['Expat.com',X,['(ທັນວາ 2025)','(Dec 2025)']],['Nomad Ranker','https://nomadranker.pages.dev/cities/vientiane/cost-of-living',['(ມີນາ 2026)','(Mar 2026)']],['Expat Arrivals','https://expatarrivals.com/asia-pacific/laos/accommodation-laos']),0,'guest')}
${fold10(t('ບໍ່ສະບາຍ ໂທຫາໃຜ?','I’m ill. Who do I call?'),`<ul class="hos18">${hosp10.map(h=>`<li><b>${h[0]}</b><small>${lo9(h[1])}${h[4]?t(', ມີລົດໂຮງໝໍ',', has ambulance'):''}</small><p>${h[3]?`<a class="sos" href="tel:${h[3].replace(/ /g,'')}"><small>${t('ສຸກເສີນ 24 ຊມ','Emergency, 24 h')}</small>${h[3]}</a>`:''}<a href="tel:${h[2].replace(/ /g,'')}"><small>${t('ໂທທົ່ວໄປ','Main number')}</small>${h[2]}</a></p></li>`).join('')}</ul>`+'<p>'+t('ກໍລະນີໜັກມັກສົ່ງຕໍ່ໄປໄທ. ປະກັນຄວນລວມການເຄື່ອນຍ້າຍຄົນເຈັບ.','Serious cases are often moved to Thailand, so make sure your insurance covers evacuation.')+'</p>'+src10(['GOV.UK','https://www.gov.uk/government/publications/laos-list-of-medical-facilities/list-of-medical-facilities-practitioners-in-laos',['(9 ທັນວາ 2025)','(9 Dec 2025)']]),0,'help')}
${fold10(t('ຂ້ອຍຂີ່ລົດຈັກໄດ້ບໍ?','Can I ride a motorbike?'),list10([
['ຖືໃບຂັບຂີ່ສາກົນ (IDP) ພ້ອມໃບຂັບຂີ່ປະເທດຕົນ. ຕ້ອງເຮັດມາຈາກບ້ານ.','Carry an International Driving Permit with your home licence. Get it before you leave.'],
['ຂີ່ລົດຈັກຕ້ອງມີປະເພດ A ໃນໃບຂັບຂີ່, ລວມທັງລົດຈັກນ້ອຍ.','Motorbikes, small scooters included, need category A on your licence.'],
['ໃສ່ໝວກກັນກະທົບ. ປະກັນອາດບໍ່ຈ່າຍຖ້າບໍ່ໃສ່ ຫຼື ດື່ມເຫຼົ້າ.','Wear a helmet. Insurance may not pay if you did not, or if you had been drinking.'],
['ບໍ່ຝາກໜັງສືຜ່ານແດນເປັນຄ່າປະກັນຕອນເຊົ່າລົດ.','Never leave your passport as a deposit when renting.'],
['ຄົນທີ່ມີໃບອະນຸຍາດເຮັດວຽກ ຂໍໃບຂັບຂີ່ລາວໄດ້.','With a work permit you can apply for a Lao licence.']])+src10(['GOV.UK',G+'safety-and-security'],[t('ສະຖານທູດຍີ່ປຸ່ນ','Embassy of Japan'),'https://www.la.emb-japan.go.jp/files/000407800.pdf'],['World Nomads','https://worldnomads.com/travel-safety/southeast-asia/laos/motorbike-safety']),0,'moto')}
</div><div>
${fold10(t('ຊື້ຊິມແບບໃດດີ?','Which SIM should I buy?'),list10([
['ຊິມນັກທ່ອງທ່ຽວ 7 ມື້ 10 GB ປະມານ 85,000 ₭, Unitel ແລະ Lao Telecom ລາຄາຄືກັນ.','A 7-day, 10 GB tourist SIM is about 85,000 ₭ from both Unitel and Lao Telecom.'],
['ຢູ່ດົນ: ຊິມທຳມະດາ 20,000–60,000 ₭ ແລ້ວຊື້ແພັກເກດ, ເຊັ່ນ 20 GB 30 ມື້ 60,000 ₭.','Longer stays: an ordinary SIM costs 20,000–60,000 ₭, then packages such as 20 GB for 30 days at 60,000 ₭.'],
['ລົງທະບຽນໃນຊື່ຕົນເອງ. ຊິມທີ່ບໍ່ແມ່ນຊື່ເຮົາອາດຖືກຕັດ.','Register it in your own name. SIMs in other names can be cut off.']])+src10(['Legend Travel Group','https://www.legendtravelgroup.com/guide/laos-sim-card-or-esim-unitel-vs-lao-telecom-prices-and-where-you-get-signal',['(25 ທັນວາ 2026)','(25 Dec 2026)']]),0,'sim')}
${fold10(t('ມີໂຮງຮຽນສາກົນບໍ?','Are there international schools?'),'<p>'+t('ໃນວຽງຈັນມີ Vientiane International School (VIS) ແລະ Australian International School (AIS) ເປັນຕົ້ນ. ຄ່າຮຽນ VIS ປະມານ $11,150–25,680 ຕໍ່ປີ ບໍ່ລວມຄ່າສະໝັກ.','Vientiane has Vientiane International School (VIS) and Australian International School (AIS), among others. VIS fees run about $11,150–25,680 a year before joining fees.')+'</p>'+src10(['Expat.com',X,['(ທັນວາ 2025)','(Dec 2025)']]),0,'school')}
${fold10(t('ມີຫຍັງຫ້າມເຮັດ?','What is not allowed?'),list10([
['ຄົນຕ່າງປະເທດຫ້າມມີຄວາມສຳພັນທາງເພດກັບຄົນລາວ ຖ້າບໍ່ໄດ້ແຕ່ງງານຕາມກົດໝາຍ. ອາດຖືກປັບ ຫຼື ກັກຂັງ.','Sexual relationships between foreigners and Lao nationals are illegal unless legally married. Penalties include fines and detention.'],
['ບຸຫຣີ່ໄຟຟ້າ ແລະ ຊິຊາ ຜິດກົດໝາຍ.','E-cigarettes and shisha are illegal.'],
['ຢາເສບຕິດລວມທັງກັນຊາ ມີໂທດໜັກຫຼາຍ.','Drugs, cannabis included, carry very heavy penalties.'],
['ບໍ່ຖ່າຍຮູບບ່ອນທະຫານ. ລະວັງກັບຂົວ ແລະ ສະໜາມບິນ.','Do not photograph military sites, and be careful around bridges and airfields.']])+src10(['GOV.UK',G+'safety-and-security']),0,'ban')}
${fold10(t('ບໍ່ໄດ້ຢູ່ວຽງຈັນເດ?','Living outside Vientiane?'),list10([
['<b>ຫຼວງພະບາງ:</b> ຊ່ວຍນັກຮຽນຝຶກອັງກິດຢູ່ Big Brother Mouse, ຮຽນຕ່ຳຜ້າຢູ່ Ock Pop Tok ຫຼື ຄົວລາວຢູ່ Tamarind.','<b>Luang Prabang:</b> practise English with students at Big Brother Mouse, learn weaving at Ock Pop Tok or Lao cooking at Tamarind.'],
['<b>ວັງວຽງ:</b> ມັກພົບກັນຜ່ານງານແລ່ນ ແລະ ປີນພູ. ເບິ່ງໜ້າກິດຈະກຳ.','<b>Vang Vieng:</b> people meet through runs and climbing. See the events page.'],
['<b>ປາກເຊ:</b> ຍັງບໍ່ພົບນັດພົບປະຈຳທີ່ຢືນຢັນໄດ້. ຖ້າຮູ້ຈັກ ບອກໃນກະດານລົມໄດ້.','<b>Pakse:</b> we found no regular meetup we could confirm. If you know one, post it on the board.']])+src10(['Ock Pop Tok','https://mekongtourism.org/ock-pop-tok-weaving-tradition-with-innovation-in-laotian-textiles/'],['Big Brother Mouse','https://www.bigbrothermouse.com/englishpractice.html']),0,'local')}
</div></div>`
}

/* ---------- Board: ready questions and quick answers ---------- */
const ready10=[
[8,0,['ຢາກໄປກວາງຊີຕອນເຊົ້າ, ໃຜຢາກຫານລົດ?','Going to Kuang Si in the morning. Anyone want to share a ride?'],4],
[13,0,['ຢູ່ວຽງຈັນ ໃຜຢາກໄປກິນເຂົ້າແລງຕະຫຼາດກາງຄືນນຳກັນ?','In Vientiane. Who wants to eat at the night market together?'],4],
[14,0,['ພັກວັງວຽງບ່ອນໃດງຽບ ແລະ ຍ່າງໄປແມ່ນ້ຳໄດ້?','Where in Vang Vieng is quiet but close to the river?'],0],
[6,0,['ດຽວນີ້ເຮືອຖ້ຳກອງລໍລາຄາເທົ່າໃດ ແລະ ນ້ຳເປັນແນວໃດ?','What does the Kong Lor cave boat cost now, and how is the water?'],3],
[4,0,['ເຊົ່າລົດຈັກຂຶ້ນພູພຽງບໍລະເວນ ຮ້ານໃດໄວ້ໃຈໄດ້?','Which motorbike rental in Pakse can I trust for the Bolaven Plateau?'],0],
[13,0,['ຫາເຮືອນເຊົ່າໃນວຽງຈັນ ຄວນເລີ່ມຢູ່ໃສ?','How do I start looking for a house to rent in Vientiane?'],0]]
function start10(k){const [i,,text,type]=ready10[k];ask(i,null,type);const a=$('#create textarea');a.value=lo9(text);a.focus()}
const faq10=[
[['ຂ້ອຍຕ້ອງມີວີຊາບໍ?','Do I need a visa?'],['ອາຊຽນ, ຍີ່ປຸ່ນ, ເກົາຫຼີໃຕ້ ແລະ ຣັດເຊຍບໍ່ຕ້ອງ (30 ວັນ, ມຽນມາ 14). ປະເທດອື່ນສ່ວນຫຼາຍຂໍໜ້າດ່ານ ຫຼື ອອນລາຍໄດ້.','ASEAN, Japan, South Korea and Russia do not (30 days, Myanmar 14). Most others can get one on arrival or online.'],"guide7(2,cur)"],
[['ລົດໄຟຊື້ປີ້ກ່ອນຈັກມື້?','How early can I buy train tickets?'],['7 ວັນກ່ອນອອກ. ຊ່ວງບຸນເຕັມໄວ.','Seven days before departure. They go fast around festivals.'],"guide7(4,cur)"],
[['ໃຊ້ບັດເຄຣດິດໄດ້ບໍ?','Can I pay by card?'],['ໄດ້ໃນບາງໂຮງແຮມ ແລະ ຮ້ານໃນວຽງຈັນ ແລະ ຫຼວງພະບາງ. ບ່ອນອື່ນໃຊ້ເງິນສົດກີບ.','At some hotels and shops in Vientiane and Luang Prabang. Elsewhere carry kip in cash.'],"guide7(2,cur)"],
[['ພາກເໜືອມີຄວັນໄຟເດືອນໃດ?','When is it smoky in the north?'],['ມີນາ ຫາ ທ້າຍເມສາ. ພະຈິກ–ກຸມພາອາກາດດີທີ່ສຸດ.','March to late April. November to February is clearest.'],"guide7(2,cur)"],
[['ມີປາຂ່າໃຫ້ເບິ່ງຢູ່ສີພັນດອນບໍ?','Can I still see dolphins at the 4,000 Islands?'],['ບໍ່ມີແລ້ວ. ໂຕສຸດທ້າຍຢູ່ຝັ່ງລາວຕາຍໃນເດືອນກຸມພາ 2022.','No. The last one on the Lao side died in February 2022.'],"visit('map',at(4))"],
[['ດື່ມເຫຼົ້າປອດໄພບໍ?','Is it safe to drink alcohol?'],['ດື່ມເບຍ ຫຼື ຂວດທີ່ປິດສະໜິດ. ບໍ່ຮັບເຫຼົ້າແຈກຟຣີ, ເຄີຍມີຄົນຕາຍຍ້ອນເມທານອນທີ່ວັງວຽງໃນປີ 2024.','Stick to beer or sealed bottles and refuse free shots. Six tourists died of methanol poisoning in Vang Vieng in 2024.'],"guide7(2,cur)"]]
function drawBoard10(){
 if(!$('#ready'))return
 $('#ready').innerHTML=`<h2>${t('ບໍ່ຮູ້ຈະຂຽນຫຍັງ? ກົດອັນໜຶ່ງເລີຍ','Not sure what to write? Tap one')}</h2><div class="rq10">${ready10.map((r,k)=>`<button onclick="start10(${k})"><b>${lo9(r[2])}</b><small>${P[r[0]][+en]}, ${types()[r[3]]}</small></button>`).join('')}</div>`
 $('#faq').innerHTML=`<div class="two10"><div><h2>${t('ຫຼາຍຄົນກໍຢາກຮູ້','Things everyone asks')}</h2>${faq10.map(([q,a,f])=>fold10(lo9(q),`<p>${lo9(a)}</p><button class="more9" onclick="${f}">${t('ອ່ານຕໍ່','Read more')}</button>`)).join('')}</div>
<div><h2>${t('ຂຽນແນວໃດໃຫ້ໄດ້ຄຳຕອບດີ','How to get a good answer')}</h2>${list10([
['ບອກວັນທີ, ຈຳນວນຄົນ ແລະ ງົບ.','Say your dates, group size and budget.'],
['ຖ້າບອກລາຄາ ໃຫ້ໃສ່ວັນທີທີ່ຈ່າຍ.','When you share a price, add the date you paid it.'],
['ບໍ່ລົງເບີໂທ, ໜັງສືຜ່ານແດນ ຫຼື ຊື່ຫ້ອງພັກ.','Leave out phone numbers, passports and room details.'],
['ຂໍອະນຸຍາດກ່ອນລົງຮູບຄົນອື່ນ, ໂດຍສະເພາະເດັກ ແລະ ພະ.','Ask before posting photos of others, children and monks above all.'],
['ນັດພົບຄັ້ງທຳອິດຢູ່ບ່ອນມີຄົນຫຼາຍ.','Meet for the first time in a busy public place.']])}</div></div>`
}

/* ---------- Guide: food, Lao words, fees ---------- */
const food10=[
[['ລາບ','Larb'],['ທົ່ວປະເທດ','Everywhere'],['ຊີ້ນຟັກຄຸກໝາກນາວ, ຫອມ ແລະ ເຂົ້າຄົ່ວ. UNESCO ຂຶ້ນທະບຽນໃນປີ 2026. ຖາມວ່າສຸກ ຫຼື ດິບ.','Minced meat with lime, herbs and roasted rice. UNESCO-listed in 2026. Ask if it is cooked.']],
[['ເຂົ້າໜຽວ','Sticky rice'],['ທົ່ວປະເທດ','Everywhere'],['ປັ້ນເປັນກ້ອນນ້ອຍດ້ວຍມື ແລ້ວຈ້ຳແຈ່ວ. ປິດຝາຕິບຫຼັງກິນແລ້ວ.','Roll a small ball by hand and dip it. Close the basket when you finish.']],
[['ຕຳໝາກຫຸ່ງ','Tam mak hoong'],['ທົ່ວປະເທດ','Everywhere'],['ໝາກຫຸ່ງດິບຕຳກັບປາແດກ. ບອກຈຳນວນໝາກເຜັດກ່ອນຕຳ.','Green papaya pounded with fermented fish. Say how many chillies first.']],
[['ເອາະຫຼາມ','Or lam'],['ຫຼວງພະບາງ','Luang Prabang'],['ແກງຂຸ້ນໃສ່ໄມ້ສະຄານ ທີ່ໃຫ້ລົດເຜັດຊາ. ບໍ່ກືນໄມ້.','A thick stew with sakhan, a peppery vine. Chew the wood, do not swallow it.']],
[['ໄຄແຜ່ນ ແລະ ແຈ່ວບອງ','Kaipen and jeow bong'],['ຫຼວງພະບາງ','Luang Prabang'],['ໄຄແມ່ນ້ຳຕາກແຫ້ງທອດກອບ ກິນກັບແຈ່ວໜັງຄວາຍ.','Crisp river weed with a sweet chilli dip made with buffalo skin.']],
[['ເຂົ້າຊອຍ','Khao soi'],['ຫຼວງນ້ຳທາ, ຫຼວງພະບາງ','Luang Namtha, Luang Prabang'],['ເສັ້ນຕັດດ້ວຍມືໃນນ້ຳໃສ ມີໝູສັບໝັກຖົ່ວເນົ່າ. ບໍ່ຄືເຂົ້າຊອຍຊຽງໃໝ່.','Hand-cut noodles in clear broth with pork and fermented soybean. Not the Chiang Mai curry.']],
[['ເຂົ້າປຽກເສັ້ນ','Khao piak sen'],['ທົ່ວປະເທດ','Everywhere'],['ເສັ້ນໜາໜຽວໃນນ້ຳແກງໄກ່ ຫຼື ໝູ. ອາຫານເຊົ້າທີ່ເບົາທ້ອງ.','Thick, chewy noodles in chicken or pork broth. A gentle breakfast.']],
[['ໝົກປາ','Mok pa'],['ແຄມແມ່ນ້ຳຂອງ','Along the Mekong'],['ປາປຸງຫອມຫໍ່ໃບຕອງໜຶ້ງ.','Fish and herbs steamed in banana leaf.']],
[['ຊີ້ນສະຫວັນ','Sien savanh'],['ສະຫວັນນະເຂດ','Savannakhet'],['ຊີ້ນແຫ້ງຫວານໃສ່ງາ ຊື້ເປັນຂອງຝາກໄດ້.','Sweet dried beef with sesame, good to take home.']],
[['ກາເຟບໍລະເວນ','Bolaven coffee'],['ຈຳປາສັກ, ສາລະວັນ','Champasak, Salavan'],['ຊິມຢູ່ສວນໃກ້ປາກຊ່ອງ. ກາເຟລາວແບບເກົ່າໃສ່ນົມຂຸ້ນ.','Taste it on farms near Paksong. Old-style Lao coffee comes with condensed milk.']]]
const words10=[
[['ທັກທາຍ','Greetings'],[['ສະບາຍດີ','sabai-dee','Hello'],['ຂອບໃຈຫຼາຍໆ','khop jai lai lai','Thank you very much'],['ບໍ່ເປັນຫຍັງ','bor pen nyang','No problem'],['ຂໍໂທດ','khor thot','Sorry, excuse me'],['ເຈົ້າຊື່ຫຍັງ?','jao seu nyang?','What is your name?'],['ຂ້ອຍມາຈາກ…','khoy ma jak…','I come from…']]],
[['ກິນ','Eating'],[['ແຊບຫຼາຍ','saep lai','Delicious'],['ບໍ່ເຜັດ','bor phet','Not spicy'],['ບໍ່ກິນຊີ້ນ','bor kin seen','I do not eat meat'],['ບໍ່ໃສ່ປາແດກ','bor sai pa daek','No fermented fish'],['ຂໍນ້ຳແດ່','khor nam dae','Water, please'],['ໄລ່ເງິນແດ່','lai ngeun dae','The bill, please']]],
[['ຊື້ຂອງ','Buying'],[['ລາຄາເທົ່າໃດ?','lakha thao dai?','How much is it?'],['ແພງໄປ','phaeng pai','Too expensive'],['ຫຼຸດໄດ້ບໍ່?','lut dai bor?','Can you lower it?'],['ເອົາອັນນີ້','ao an nee','I will take this one']]],
[['ເດີນທາງ','Getting around'],[['ໄປ…','pai…','Go to…'],['ຢູ່ໃສ?','yoo sai?','Where is it?'],['ຊ້າຍ / ຂວາ','sai / khwa','Left / right'],['ຈອດບ່ອນນີ້','jot bon nee','Stop here'],['ອອກຈັກໂມງ?','ork jak mong?','What time does it leave?']]],
[['ຂໍຄວາມຊ່ວຍເຫຼືອ','Help'],[['ຊ່ວຍແດ່!','suay dae!','Help!'],['ຂ້ອຍເຈັບ','khoy jep','I am hurt or ill'],['ໄປໂຮງໝໍ','pai hong mor','Go to the hospital'],['ຫ້ອງນ້ຳຢູ່ໃສ?','hong nam yoo sai?','Where is the toilet?']]],
[['ຕົວເລກ','Numbers'],[['ໜຶ່ງ, ສອງ, ສາມ','neung, song, sam','1, 2, 3'],['ສີ່, ຫ້າ, ຫົກ','see, ha, hok','4, 5, 6'],['ເຈັດ, ແປດ, ເກົ້າ, ສິບ','jet, paet, kao, sip','7, 8, 9, 10'],['ໜຶ່ງພັນ','neung phan','1,000'],['ໜຶ່ງໝື່ນ','neung meun','10,000'],['ໜຶ່ງແສນ','neung saen','100,000']]]]
const fees10=[
[13,['ທາດຫຼວງ','Pha That Luang'],'30,000 ₭',['08:00–12:00, 13:00–16:00. ປິດວັນຈັນ','08:00–12:00, 13:00–16:00. Closed Mondays']],
[13,['ວັດສີສະເກດ','Wat Si Saket'],'30,000 ₭',['08:00–12:00, 13:00–17:00','08:00–12:00, 13:00–17:00']],
[13,['ຫໍພະແກ້ວ','Haw Phra Kaew'],'30,000 ₭',['08:00–12:00, 13:00–16:00','08:00–12:00, 13:00–16:00']],
[13,['ວັດຊຽງຄວນ','Buddha Park'],'30,000 ₭',['08:00–16:00','08:00–16:00']],
[13,['ສູນ COPE','COPE Visitor Centre'],['ຟຣີ','Free'],['08:30–16:00','08:30–16:00']],
[8,['ຫໍພິພິທະພັນພະລາຊະວັງ','Royal Palace Museum'],'200,000 ₭',['08:00–11:30, 13:30–16:00. ມື້ປິດບໍ່ແນ່ນອນ, ຖາມກ່ອນ','08:00–11:30, 13:30–16:00. Closing day varies by source']],
[8,['ວັດຊຽງທອງ','Wat Xieng Thong'],'60,000 ₭',['06:00–18:00','06:00–18:00']],
[8,['ຕາດກວາງຊີ','Kuang Si Falls'],'100,000 ₭',['08:00–17:30','08:00–17:30']],
[8,['ຖ້ຳປາກອູ','Pak Ou Caves'],'60,000 ₭',['08:00–17:00','08:00–17:00']],
[17,['ທົ່ງໄຫຫີນ ຈຸດ 1','Plain of Jars Site 1'],'35,000 ₭',['ຈຸດ 2 ແລະ 3: 30,000 ₭','Sites 2 and 3: 30,000 ₭']],
[5,['ຖ້ຳວຽງໄຊ','Vieng Xai Caves'],'60,000 ₭',['ຮອບ 09:00 ແລະ 13:00','Tours at 09:00 and 13:00']],
[4,['ວັດພູ','Vat Phou'],'50,000 ₭',['08:00–17:00, ລວມລົດຮັບສົ່ງ','08:00–17:00, cart included']]]
const dish16=['larb','rice','papaya','stew','kaipen','soup','noodle','mok','jerky','coffee']
const place16=['culture','temple','temple','statue','people','palace','temple','falls','cave','jar','cave','ruin']
const meal16=l=>`<div class="meal16">${l.map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>`
function show16(a,b){const [x,y,z]=words10[a][1][b];modal(z,`<p class="big16" lang="lo">${x}</p><p class="read16">${y}</p><p>${t('ຍື່ນໂທລະສັບໃຫ້ຄົນລາວອ່ານໄດ້ເລີຍ.','Hold up your phone so people can read it.')}</p>`)}
// entry tickets: hours drawn on a 06:00-18:00 bar, status worked out from the time in Laos
function fee16(){
 const c=new Date(Date.now()+7*36e5),now=c.getUTCHours()+c.getUTCMinutes()/60,x=v=>(v-6)/.12
 return `<ul class="fee16">${fees10.map(([i,n,f,h],j)=>{
  const sp=[...h[1].matchAll(/(\d\d):(\d\d)–(\d\d):(\d\d)/g)].map(m=>[+m[1]+m[2]/60,+m[3]+m[4]/60]),off=/Closed Mondays/.test(h[1])&&c.getUTCDay()===1,on=!off&&sp.some(([a,b])=>now>=a&&now<b)
  return `<li>${pic16(place16[j],'c'+j%5)}<div><b>${lo9(n)}</b><small>${P[i][+en]}</small>${sp.length?`<div class="day15" aria-hidden="true">${sp.map(([a,b])=>`<i style="left:${x(a)}%;width:${(b-a)/.12}%"></i>`).join('')}${now>=6&&now<=18?`<u style="left:${x(now)}%"></u>`:''}</div>`:''}<span>${lo9(h)}</span></div><p><strong>${Array.isArray(f)?lo9(f):f}</strong>${sp.length?`<em class="${on?'on':''}">${off?t('ປິດມື້ນີ້','Closed today'):on?t('ຢູ່ໃນໂມງເປີດ','Open hours now'):t('ນອກໂມງເປີດ','Outside hours')}</em>`:''}</p></li>`}).join('')}</ul>`
}
function guide10(k){
 if(k===6)return `<h3>${t('10 ຢ່າງທີ່ຄວນຊິມ','Ten things to taste')}</h3><dl class="dish16">${food10.map(([n,w,d],j)=>`<div>${pic16(dish16[j],'c'+j%5)}<dt>${lo9(n)}<small>${lo9(w)}</small></dt><dd>${lo9(d)}</dd></div>`).join('')}</dl>`+
  fold10(t('ກິນຄາບໜຶ່ງເທົ່າໃດ?','What does a meal cost?'),meal16([[t('ຂ້າງທາງ','Street food'),'20,000–80,000 ₭'],[t('ຮ້ານທ້ອງຖິ່ນ','Local restaurant'),'30,000–100,000 ₭'],[t('ຮ້ານອາຫານຕາເວັນຕົກ','Western restaurant'),'80,000–250,000 ₭']])+src10(['South East Asia Backpacker','https://southeastasiabackpacker.com/cost-of-travel/laos/']),true,'money')+
  fold10(t('ກິນເຈ ຫຼື ແພ້ອາຫານບໍ?','Vegetarian, or allergic?'),'<p>'+t('ແກງ ແລະ ຜັກຫຼາຍຢ່າງໃສ່ນ້ຳປາ ຫຼື ປາແດກ. ບອກທັງ “ບໍ່ກິນຊີ້ນ” ແລະ “ບໍ່ໃສ່ປາແດກ, ບໍ່ໃສ່ນ້ຳປາ”. ຖ້າແພ້ຖົ່ວດິນ ບອກກ່ອນສັ່ງຕຳ ແລະ ເຝີ. ໃຫ້ຮ້ານອ່ານຄຳລາວໃນໂທລະສັບ.','Many soups and vegetable dishes contain fish sauce or padaek. Say both “bor kin seen” and “bor sai pa daek, bor sai nam pa”. With a peanut allergy, speak up before ordering papaya salad or noodles. Show the Lao text on your phone.')+'</p>',false,'papaya')+
  fold10(t('ຖືກຊວນໄປກິນເຂົ້າ? ດີໃຈນຳ!','Invited for a meal? Lucky you!'),list10([['ນັ່ງພື້ນ ແລະ ບໍ່ຢຽດຕີນໄປຫາຄົນອື່ນ ຫຼື ພາເຂົ້າ.','Sit on the floor and keep your feet away from people and the food.'],['ໃຫ້ຄົນເຖົ້າກິນກ່ອນ ແລ້ວຕັກເທື່ອລະໜ້ອຍ.','Let elders start, then take a little at a time.'],['ໃຊ້ມືກິນເຂົ້າໜຽວ ແລະ ບ່ວງກິນແກງ.','Eat sticky rice with your hand and soup with a spoon.'],['ຖ້າອີ່ມ ເວົ້າວ່າ “ອີ່ມແລ້ວ, ແຊບຫຼາຍ”.','When full, say “im laeo, saep lai”.']]),false,'rice')+
  src10([t('ວິກິພີເດຍລາວ: ເອາະຫຼາມ','Lao Wikipedia: or lam'),'https://lo.wikipedia.org/wiki/ເອາະຫຼາມ'],['UNESCO: larb','https://ich.unesco.org/en/RL/02409'],['National Geographic','https://www.nationalgeographic.com/travel/article/culinary-guide-laos'],['Wikipedia: seen savanh','https://en.wikipedia.org/wiki/Seen_savanh'])
 if(k===7)return `<p>${t('ອອກສຽງໃນຕົວອັກສອນລາຕິນເປັນພຽງປະມານ. ໃຫ້ຄົນລາວອ່ານຄຳລາວໃນໜ້ານີ້ຈະແນ່ນອນກວ່າ.','The Latin spelling is approximate. Lao is tonal, so showing the Lao text often works best.')} ${t('ກົດຄຳໃດ ຄຳນັ້ນຈະໃຫຍ່ເຕັມຈໍ.','Tap a phrase to show it large.')}</p>`+words10.map(([n,l],a)=>`<h3 class="top16">${pic16(['hello','food','bag','tuk','help','num'][a])}${lo9(n)}</h3><ul class="say17">${l.map(([x,y,z],b)=>`<li><button onclick="show16(${a},${b})"><b lang="lo">${x}</b><i>${y}</i><span lang="en">${z}</span></button></li>`).join('')}</ul>`).join('')
 return `<p>${t('ລາຄາສຳລັບຜູ້ໃຫຍ່ຕ່າງປະເທດ. ວັດ ແລະ ຫໍພິພິທະພັນຫຼາຍແຫ່ງປິດຕອນທ່ຽງ.','Prices for foreign adults. Many temples and museums close at midday.')}</p>`+fee16()+'<p class="note">'+t('ລາຄາຢູ່ຫຼວງພະບາງແມ່ນລາຄາໃໝ່ຕັ້ງແຕ່ 15 ພະຈິກ 2026. ບ່ອນອື່ນອາດຂຶ້ນແລ້ວ. ເອົາເງິນສົດເຜື່ອໄວ້ໜ້ອຍໜຶ່ງເດີ້.','Luang Prabang fees are the new ones from 15 November 2026. Others may have gone up. Bring a little extra cash.')+'</p>'+
  fold10(t('ເຮືອຖ້ຳກອງລໍ','Kong Lor cave boat'),'<p>'+t('ແຕ່ລະແຫຼ່ງບອກບໍ່ຄືກັນ: 130,000 ₭ ຕໍ່ລຳ (ມິຖຸນາ 2026) ຫຼື 100,000–250,000 ₭ ຕໍ່ຄົນ (2026). ຖາມຢູ່ທ່າກ່ອນຂຶ້ນ.','Sources disagree: 130,000 ₭ per boat (June 2026) or 100,000–250,000 ₭ per person (2026). Ask at the pier first.')+'</p>',false,'cave')+
  src10(['Tourism Luang Prabang','https://tourismluangprabang.org/things-to-do/'],['Tourism Laos',TL+page10[13]],['IDC Travel','https://www.idctravel.com/blog/best-museums-in-laos.html'],['Wikivoyage','https://en.wikivoyage.org/wiki/Luang_Prabang'],['vatphou-champassak.com','https://vatphou-champassak.com/'])
}
const ride10=()=>fold10(t('ໄປມາໃນເມືອງແນວໃດ?','How do I get around town?'),list10([
['<b>LOCA:</b> ແອັບເອີ້ນລົດຫຼັກໃນວຽງຈັນ ແລະ ຫຼວງພະບາງ. ເຫັນລາຄາກ່ອນຂຶ້ນ. Grab ໃຊ້ບໍ່ໄດ້ໃນລາວ.','<b>LOCA:</b> the main ride app in Vientiane and Luang Prabang. You see the price first. Grab does not work in Laos.'],
['<b>ຕຸກຕຸກ:</b> ຕົກລົງລາຄາກ່ອນຂຶ້ນ ແລະ ຖາມວ່າຕໍ່ຄົນ ຫຼື ທັງຄັນ.','<b>Tuk-tuk:</b> agree the fare first, and ask if it is per person or for the whole vehicle.'],
['<b>ສະຖານີລົດໄຟວຽງຈັນ:</b> ລົດເມສາຍ 28 ປະມານ 25,000 ₭, ແທັກຊີປະມານ $15.','<b>Vientiane railway station:</b> bus 28 is about 25,000 ₭, a taxi about $15.'],
['<b>ສະຖານີຫຼວງພະບາງ:</b> ລົດເມສີຂຽວຈາກສວນທາດຫຼວງ 55,000 ₭ (ປ້າຍປີ 2026).','<b>Luang Prabang station:</b> green bus from That Luang Park, 55,000 ₭ (2026 sign).'],
['<b>ກວາງຊີ:</b> ລົດລວມ 45,000 ₭ ຂາດຽວ, 90,000 ₭ ໄປກັບ (ຕຸລາ 2025).','<b>Kuang Si:</b> shared bus 45,000 ₭ one way, 90,000 ₭ return (Oct 2025).']])+src10(['Seat61','https://www.seat61.com/Laos.htm'],['Hobo Maps','https://hobomaps.com/LPbusToRailStation2026.jpg'],['Wikivoyage','https://en.wikivoyage.org/wiki/Luang_Prabang'],['KPL','https://kpl.gov.la/detail.aspx?id=95012']),false,'tuk')
function drawMore10(){drawThemes10();drawHeet10();drawLife10();drawBoard10();draw11();drawHow11()}
