// A province as one long story page. Each chapter scrolls into the next; the data for one province is one object.
// Facts checked 1 Jan 2027. Sources are listed at the foot of each chapter.
const TLP20='https://tourismluangprabang.org/',WK20='https://en.wikipedia.org/wiki/'
const story20={8:{
 line:['ເມືອງເກົ່າລະຫວ່າງແມ່ນ້ຳຂອງ ກັບ ນ້ຳຄານ. ເລື່ອນລົງໄປ ແລ້ວຄ່ອຍໆຮູ້ຈັກກັນ.','An old town between the Mekong and the Nam Khan. Scroll down and get to know it.'],
 history:[
  ['698',['ເມືອງຊວາ','Muang Sua'],['ເລົ່າສືບກັນມາວ່າ ເມືອງນີ້ຕັ້ງຂຶ້ນປີນີ້ ໃນຊື່ ເມືອງຊວາ. ຕໍ່ມາຈຶ່ງເອີ້ນວ່າ ຊຽງທອງ.','By tradition the town was founded this year as Muang Sua. Later it was called Xieng Thong.'],'boat'],
  ['1353',['ເມືອງຫຼວງລ້ານຊ້າງ','Capital of Lan Xang'],['ເຈົ້າຟ້າງຸ່ມ ຕັ້ງອານາຈັກລ້ານຊ້າງ ແລະ ເອົາບ່ອນນີ້ເປັນເມືອງຫຼວງ.','Fa Ngum founds the kingdom of Lan Xang and rules from here.'],'ele'],
  ['1359',['ພະບາງ','The Pha Bang'],['ກະສັດຂະແໝມອບພະບາງໃຫ້ເຈົ້າຟ້າງຸ່ມ. ພະພຸດທະຮູບສູງ 83 ຊມ ອົງນີ້ ແມ່ນທີ່ມາຂອງຊື່ “ຫຼວງພະບາງ”.','The Khmer king gives Fa Ngum an 83 cm Buddha image, the Pha Bang. The town is later named after it.'],'statue'],
  ['1560',['ວັດຊຽງທອງ','Wat Xieng Thong'],['ເຈົ້າໄຊເສດຖາທິລາດ ສ້າງວັດຊຽງທອງ. ໃນທົດສະວັດດຽວກັນ ກໍຍ້າຍເມືອງຫຼວງໄປວຽງຈັນ.','King Setthathirath builds Wat Xieng Thong, and in the same decade moves the capital to Vientiane.'],'temple'],
  ['1707',['ລ້ານຊ້າງແຍກກັນ','Lan Xang splits'],['ຫຼວງພະບາງກາຍເປັນອານາຈັກຂອງຕົນເອງ.','Luang Prabang becomes a kingdom of its own.'],''],
  ['1887',['ເມືອງຖືກເຜົາ','The town burns'],['ກອງທັບຂອງ ແດ່ວ ວັນ ຈີ ແລະ ຮໍ່ທຸງດຳ ບຸກປຸ້ນເມືອງ. ວັດຊຽງທອງລອດມາໄດ້.','Đèo Văn Trị’s men and the Black Flags sack the town. Wat Xieng Thong survives.'],'flame'],
  ['1904',['ພະລາຊະວັງ','The Royal Palace'],['ຫຼັງຝຣັ່ງເຂົ້າປົກຄອງປີ 1893, ພະລາຊະວັງຫຼັງໃໝ່ກໍເລີ່ມສ້າງ. ດຽວນີ້ແມ່ນຫໍພິພິທະພັນ.','French rule begins in 1893. Work on a new palace starts in 1904, and today it is the National Museum.'],'palace'],
  ['1975',['ສປປ ລາວ','The Lao PDR'],['ວັນທີ 2 ທັນວາ ສະຖາປະນາ ສປປ ລາວ. ລະບອບກະສັດສິ້ນສຸດລົງ.','The Lao PDR is founded on 2 December and the monarchy ends.'],'star'],
  ['1995',['ມໍລະດົກໂລກ','World Heritage'],['UNESCO ຂຶ້ນທະບຽນເມືອງເກົ່າ ຍ້ອນວັດ, ເຮືອນລາວ ແລະ ຕຶກແບບຝຣັ່ງຢູ່ນຳກັນຢ່າງກົມກຽວ.','UNESCO lists the old town, where temples, Lao houses and French-era buildings stand together.'],'unesco']],
 historySrc:[['UNESCO','https://whc.unesco.org/en/list/479/'],[['ຫໍພິພິທະພັນ','National Museum'],TLP20+'things-to-do/culture-history/national-museum/'],[['ວັດຊຽງທອງ','Wat Xieng Thong'],TLP20+'things-to-do/buddhism/wat-xiengthong/'],['Wikipedia',WK20+'Luang_Prabang']],
 historyNote:['ບາງປີ ແຕ່ລະແຫຼ່ງບອກບໍ່ຄືກັນ ເຊັ່ນ ປີທີ່ພະບາງມາຮອດ ແລະ ປີທີ່ຍ້າຍເມືອງຫຼວງ.','Sources differ on some dates, such as when the Pha Bang arrived and when the capital moved.'],
 ways:[
  ['travel',['ລົດໄຟ','Train'],['ຈາກວຽງຈັນ','from Vientiane'],['ປະມານ 2 ຊມ','about 2 h'],['ຊັ້ນ 2 ປະມານ 360,000–385,000 ₭. ສະຖານີຢູ່ນອກເມືອງ 12–15 ກມ.','2nd class is about 360,000–385,000 ₭. The station is 12–15 km out of town.'],['ເບິ່ງເວລາລົດໄຟ','See train times','guide.html#travel'],.9],
  ['plane',['ຍົນ','Plane'],['ຈາກບາງກອກ, ຮ່າໂນ້ຍ, ຊຽງໃໝ່, ສຽມລາບ','from Bangkok, Hanoi, Chiang Mai, Siem Reap'],['ບິນກົງ','Direct flights'],['ສະໜາມບິນຢູ່ຫ່າງເມືອງພຽງ 4 ກມ. ຖ້ຽວບິນປ່ຽນຕາມລະດູ, ກວດກັບສາຍການບິນກ່ອນຈອງ.','The airport is only 4 km from town. Routes change by season, so check with the airline before you book.'],null,.84],
  ['bus',['ລົດຕູ້','Van'],['ຈາກວັງວຽງ','from Vang Vieng'],['5–6 ຊມ','5–6 h'],['ທາງພູຄົດໄປຄົດມາ. ຄົນເມົາລົດຄວນກຽມຢາ.','A winding mountain road. Bring tablets if you get carsick.'],null,.6],
  ['boat',['ເຮືອຊ້າ','Slow boat'],['ຈາກຫ້ວຍຊາຍ','from Houayxay'],['2 ມື້','2 days'],['ລ່ອງຂອງລົງມາ ນອນປາກແບ່ງ 1 ຄືນ. ທ່າເຮືອຢູ່ຫ່າງເມືອງປະມານ 9 ກມ.','Down the Mekong with a night in Pakbeng. The pier is about 9 km from town.'],['ເບິ່ງລາຄາ','See the fare','guide.html#travel'],.36]],
 goSrc:[['Tourism Laos, 4/2026','https://www.tourismlaos.org/2026/04/01/laos-china-railway-raises-fares-across-all-routes-starting-1-april/'],['Hobo Maps, 8/2026','https://hobomaps.com/RailFaresVientiane.jpg'],['Tourism Luang Prabang',TLP20+'travel-guide/access/'],['12Go','https://12go.asia/en/travel/luang-prabang/vang-vieng/']],
 food:[
  ['stew',['ເອາະຫຼາມ','Or lam'],['ແກງຂຸ້ນ ໃສ່ຊີ້ນ, ໝາກເຂືອ ແລະ ໄມ້ສະຄານທີ່ເຜັດຊາລີ້ນ. ຂຸ້ນຍ້ອນເຂົ້າໜຽວ. ໄມ້ສະຄານຫຍ້ຳເອົາລົດ ແຕ່ບໍ່ກືນ.','A thick stew of meat, eggplant and sakhan, a peppery wood that tingles. Sticky rice thickens it. Chew the sakhan, don’t swallow it.']],
  ['kaipen',['ໄຄແຜ່ນ ກັບ ແຈ່ວບອງ','Khai phaen and jaew bong'],['ໄຄຈາກແມ່ນ້ຳ ຕາກເປັນແຜ່ນກັບກະທຽມ, ໝາກເລັ່ນ ແລະ ງາ ແລ້ວທອດກອບ. ຈ້ຳແຈ່ວບອງທີ່ໃສ່ໜັງຄວາຍ.','River weed dried in sheets with garlic, tomato and sesame, then fried crisp. Dip it in jaew bong, a chilli paste with buffalo skin.']],
  ['noodle',['ເຂົ້າຊອຍ','Khao soi'],['ເສັ້ນເຂົ້າໃນນ້ຳໃສ ໜ້າໝູສັບກັບໝາກເລັ່ນ ແລະ ຖົ່ວເນົ່າ. ຄົນລະຢ່າງກັບເຂົ້າຊອຍຊຽງໃໝ່.','Rice noodles in clear broth, topped with minced pork, tomato and fermented soybean. Nothing like the Chiang Mai curry.']],
  ['mok',['ໝົກປາ','Mok pa'],['ປາປຸງກັບຫົວສີໄຄ, ຜັກຊີ, ຫົວຜັກບົ່ວ ແລະ ໝາກເຜັດ ຫໍ່ໃບຕອງໜຶ້ງ.','Fish with lemongrass, dill, spring onion and chilli, steamed in a banana leaf.']],
  ['papaya',['ຕຳໝາກຫຸ່ງຫຼວງພະບາງ','Luang Prabang papaya salad'],['ໝາກຫຸ່ງຝານເປັນແຜ່ນຍາວໆ ບາງໆ ບໍ່ແມ່ນເສັ້ນນ້ອຍ. ບອກຈຳນວນໝາກເຜັດກ່ອນຕຳ.','The papaya is shaved into long flat strips, not thin threads. Say how many chillies before they start.']],
  ['rice',['ເຂົ້າໜຽວ','Sticky rice'],['ຢູ່ກາງພາສະເໝີ. ປັ້ນກ້ອນນ້ອຍດ້ວຍມື ແລ້ວຈ້ຳ. ກິນແລ້ວປິດຝາຕິບ.','Always in the middle. Roll a small ball by hand and dip it. Close the basket when you finish.']]],
 foodSrc:[['Tourism Laos','https://www.tourismlaos.org/northern-provinces/louangphabang-province/'],['WIPO','https://www.wipo.int/en/web/ip-advantage/w/traditional-laotian-snack-nv-riverweed'],['Wikipedia',WK20+'Or_lam'],['Food Network','https://www.foodnetwork.com/recipes/luang-prabang-papaya-salad-25035105']],
 alms:[
  ['ມາກ່ອນແຈ້ງ','Come before sunrise',['ມີນາ–ຕຸລາ 05:30–06:30. ພະຈິກ–ກຸມພາ 06:00–07:00.','March to October 05:30–06:30. November to February 06:00–07:00.']],
  ['ງຽບໆ','Stay quiet',['ຄົນລາວໃສ່ບາດດ້ວຍໃຈ. ໃສ່ນຳໄດ້ ຖ້າມີຄວາມໝາຍກັບເຈົ້າແທ້.','For Lao people this is prayer. Give only if it means something to you.']],
  ['ຢືນຫ່າງ 5 ແມັດ','Stand 5 metres back',['ຖ້າມາເບິ່ງຊື່ໆ. ຖ່າຍຮູບໄດ້ ແຕ່ບໍ່ໃຊ້ແຟລດ.','If you are only watching. Photos are fine without flash.']],
  ['ປົກບ່າ ແລະ ຂາ','Cover shoulders and legs',['ແລະ ຢ່າຈັບຕົວພະ.','And never touch a monk.']]],
 feasts:[
  ['pimai',['14–16 ເມສາ','14–16 April'],['ບຸນປີໃໝ່ລາວ','Pi Mai, Lao New Year'],['ແຫ່ນາງສັງຂານຈາກວັດທາດໄປວັດຊຽງທອງ. ປູ່ເຍີຍ່າເຍີ ໜ້າກາກຜົມຍາວ ອອກມາໃຫ້ເຫັນແຕ່ປີລະເທື່ອ. ຈາກນັ້ນອັນເຊີນພະບາງໄປວັດໃໝ່ ໃຫ້ທຸກຄົນສົງນ້ຳ.','Nang Sangkhan rides from Wat That to Wat Xieng Thong. Pou Nyeu and Nya Nyeu, the masked ancestors, come out only now. Then the Pha Bang goes to Wat Mai for everyone to bathe.'],['ປີ 2026 ງານທັງໝົດຈັດ 11–20 ເມສາ. ກຳນົດການປີ 2027 ຍັງບໍ່ອອກ.','In 2026 the full programme ran 11–20 April. The 2027 one is not out yet.']],
  ['race',['31 ສິງຫາ 2027','31 August 2027'],['ບຸນຊ່ວງເຮືອນ້ຳຄານ','Nam Khan boat races'],['ຕອນເຊົ້າມືດວາງຫໍ່ເຂົ້າໃຫ້ຜູ້ລ່ວງລັບ. ຕອນບ່າຍຮ້ອງເຊຍເຮືອ. ປີ 2026 ມີ 27 ລຳ.','Before dawn, food parcels for the dead. Later, the whole town cheers the boats. In 2026 there were 27.']],
  ['fireboat',['ປະມານ 15 ຕຸລາ 2027','Around 15 October 2027'],['ໄຫຼເຮືອໄຟ','Lai Heua Fai'],['ອອກພັນສາ. ແຕ່ລະບ້ານແຫ່ເຮືອໂຄມໄຟລົງໄປປ່ອຍຕາມແມ່ນ້ຳຂອງ.','The rains retreat ends. Villages carry lantern boats through town and set them on the Mekong.']]],
 tradSrc:[[['ໃສ່ບາດ','Alms giving'],TLP20+'things-to-do/buddhism/morning-alms-sai-bat/'],[['ປີໃໝ່','Pi Mai'],'https://www.luangprabangculture.com/miss-lao-new-year.html'],['KPL','https://kpl.gov.la/detail.aspx?id=97815'],['Tourism Laos','https://www.tourismlaos.org/welcome/buddhism-and-belief/festivals/']],
 see:[
  ['temple',['ວັດຊຽງທອງ','Wat Xieng Thong'],'06:00–18:00','60,000',0,'things-to-do/buddhism/wat-xiengthong/'],
  ['palace',['ຫໍພິພິທະພັນແຫ່ງຊາດ','National Museum'],'08:00–11:30, 13:30–16:00','200,000','20,000','things-to-do/culture-history/national-museum/'],
  ['culture',['ພູສີ','Mount Phousi'],'06:00–18:00','60,000','15,000','things-to-do/nature/phou-si-mountain/'],
  ['falls',['ຕາດກວາງຊີ','Kuang Si Falls'],'08:00–17:30','100,000','20,000','things-to-do/nature/kuang-si-waterfall/'],
  ['cave',['ຖ້ຳປາກອູ','Pak Ou Caves'],'08:00–17:00','60,000','15,000','things-to-do/nature/pak-ou-cave-tham-ting/']],
 craft:[
  ['silk',['ບ້ານຊ່າງຄ້ອງ','Ban Xang Khong'],['ຕ່ຳແຜ່ນຜ້າໄໝ ແລະ ເຮັດເຈ້ຍສາ. ຂ້າມນ້ຳຄານໄປ ປະມານ 3 ກມ.','Silk weaving and mulberry-bark paper, about 3 km away across the Nam Khan.']],
  ['vase',['ບ້ານຈານ','Ban Chan'],['ປັ້ນໝໍ້ດິນດ້ວຍມື ຢູ່ຝັ່ງຈອມເພັດ. 08:00–17:00.','Pots shaped by hand on the Chomphet side of the Mekong. 08:00–17:00.']],
  ['craft',['Ock Pop Tok','Ock Pop Tok'],['ສູນຜ້າແຄມຂອງ. ເບິ່ງຟຣີ, ມີຄົນພາຊົມ.','A textile centre by the Mekong with a free tour.']],
  ['people',['TAEC','TAEC'],['ຫໍພິພິທະພັນຊົນເຜົ່າ. 35,000 ₭, ຄົນລາວຟຣີ.','The ethnic arts museum. 35,000 ₭, free for Lao citizens.']]],
 craftSrc:[['Tourism Luang Prabang',TLP20+'things-to-do/'],['Ock Pop Tok','https://www.ockpoptok.com/visit-us/living-crafts-center/']]
}}
const at20=+document.documentElement.dataset.province
const src20=l=>'<p class="src20">'+t('ແຫຼ່ງຂໍ້ມູນ: ','Sources: ')+l.map(([n,u])=>`<a target="_blank" rel="noopener" href="${u}">${Array.isArray(n)?lo9(n):n}</a>`).join(', ')+'</p>'
const chap20=[['history',['ປະຫວັດ','History']],['travel',['ເດີນທາງ','Getting there']],['food',['ອາຫານ','Food']],['ways',['ປະເພນີ','Traditions']],['see',['ບ່ອນທ່ຽວ','Places']],['hands',['ຫັດຖະກຳ','Crafts']]]

/* ---------- the opening scene: dawn over the peninsula, drawn here ---------- */
const scene20=(()=>{
 const tier=(x,y,w,h,f,e)=>`<path fill="${f}" stroke="${e}" stroke-width="5" stroke-linejoin="round" d="M${x} ${y}Q${x+w*.26} ${y+h*.74} ${x+w} ${y+h}L${x+w*.93} ${y+h+15}H${x-w*.93}L${x-w} ${y+h}Q${x-w*.26} ${y+h*.74} ${x} ${y}Z"/><path fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round" d="M${x+w} ${y+h}q13 0 16-15M${x-w} ${y+h}q-13 0-16-15M${x} ${y}q-3-16 6-27"/>`
 const wat=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path fill="#f3dfb6" d="M-118-78H118V0H-118Z"/><path fill="#5a2026" d="M-26-62H26V0H-26ZM-92-56H-62V-16H-92ZM62-56H92V-16H62Z"/><path fill="#d99a2b" d="M-108-80h10V0h-10ZM-50-80h10V0h-10ZM40-80h10V0H40ZM98-80h10V0H98Z"/><path fill="#c9b48b" d="M-138 0H138V16H-138Z"/>${tier(0,-300,104,128,'#6d2a2c','#e0a53a')}${tier(0,-252,142,132,'#7d3130','#e0a53a')}${tier(0,-204,182,128,'#8e3a34','#e0a53a')}<path fill="#f0c05a" d="M0-172 46-96H-46Z"/></g>`
 const palm=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-linecap="round"><path stroke-width="8" d="M0 0Q10-80-4-170"/><path stroke-width="10" d="M-4-170Q-46-204-82-168M-4-170Q-34-228-74-222M-4-170Q0-232 34-240M-4-170Q44-214 76-182M-4-170Q34-182 58-140M-4-170Q-44-176-60-132"/></g>`
 const house=(x,y,w,c)=>`<path fill="#efd5ab" d="M${x} ${y-30}h${w}v30h${-w}Z"/><path fill="${c}" d="M${x-9} ${y-28}L${x+16} ${y-60}H${x+w-16}L${x+w+9} ${y-28}Z"/><path fill="#7c5142" d="M${x+12} ${y-20}h10v20h-10ZM${x+w-24} ${y-20}h10v12h-10Z"/>`
 const L=(d,a)=>`<g data-d="${d}">${a}</g>`
 return `<svg class="scene20" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky20" x2="0" y2="1"><stop stop-color="#f5bd94"/><stop offset=".5" stop-color="#fad9a6"/><stop offset=".8" stop-color="#fdf0cb"/></linearGradient><linearGradient id="riv20" x2="0" y2="1"><stop stop-color="#f3cf9f"/><stop offset=".45" stop-color="#9fc0b4"/><stop offset="1" stop-color="#5f9b97"/></linearGradient></defs><path fill="url(#sky20)" d="M0 0H1440V760H0Z"/>
${L(.3,'<circle cx="1010" cy="330" r="150" fill="#fff1c4" opacity=".5"/><circle cx="1010" cy="330" r="84" fill="#fff6d8"/>')}
${L(.22,'<path fill="#e2a78f" d="M-20 470C90 380 150 360 240 392S390 300 480 322 620 410 700 380 860 290 960 332 1110 420 1210 372 1370 330 1460 380V700H-20Z"/>')}
${L(.15,'<path fill="#b98a8c" d="M-20 530C80 450 200 470 280 440S450 480 560 470 800 430 900 462 1090 400 1180 410 1340 470 1460 440V700H-20Z"/><path fill="#fff3da" opacity=".5" d="M-20 548C160 520 300 556 480 536S820 552 980 528 1280 552 1460 530V600H-20Z"/>')}
${L(.08,'<path fill="#4f7468" d="M470 640C540 560 610 430 700 396 740 380 790 384 830 402 920 444 980 560 1060 640Z"/><path fill="#3f6459" d="M560 640C620 580 650 500 704 486 742 500 760 470 796 500 850 540 900 590 960 640Z"/><g fill="#e6a938"><path d="M736 392h56v-14h-56ZM744 378h40l-6-16h-28ZM752 362h24l-7-28-2-26-3-22-3 22-2 26Z"/></g>')}
${L(.03,palm(150,640,1,'#3c5f56')+palm(92,648,.8,'#47695f')+palm(1130,640,.95,'#3c5f56')+palm(1330,646,1.1,'#35574f')+house(560,640,92,'#9c4a3a')+house(676,640,70,'#84403a')+house(770,640,104,'#9c4a3a')+house(900,640,76,'#84403a')+house(1000,640,96,'#9c4a3a')+house(1176,642,86,'#84403a')+'<path fill="#47695f" d="M-20 652C60 612 130 628 200 634S330 640 420 632 540 622 640 636 860 626 960 636 1180 620 1280 634 1400 624 1460 632V672H-20Z"/>'+'<g class="wat20">'+wat(350,640,1)+'</g>')}
<path fill="url(#riv20)" d="M-20 656C240 644 480 664 760 654S1240 646 1460 656V760H-20Z"/><g stroke="#fff6dd" stroke-width="3" stroke-linecap="round" opacity=".65"><path d="M960 672h110M1000 686h60M930 702h150M980 720h80M120 690h90M420 706h120M620 682h60M1220 700h90"/></g>
<g class="boat20" transform="translate(700 712)"><path fill="#6b3a2a" d="M-118-8Q-60 14 20 14T128-14Q92 30 20 30H-50Q-100 24-118-8Z"/><path fill="#c8452d" d="M-66-34Q0-46 72-36L76-28Q0-38-70-26Z"/><path stroke="#6b3a2a" stroke-width="4" d="M-56-28V8M-14-34V12M28-34V12M66-30V8"/></g></svg>`
})()
// the last scene: a lantern boat on the Mekong at night
const night20=(()=>{
 const wave=(y,c)=>`<path fill="${c}" d="M-60 ${y}${'q45-20 90 0t90 0'.repeat(9)}V640H-60Z"/>`,lamp=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r*2.6}" fill="${c}" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const sail=[1,2,4,5,7,8,9,8,7,5,4,2,1].map((n,i)=>[...Array(n)].map((_,j)=>lamp(848+i*36,388-j*27,6.5,(i+j)%2?'#ffb84a':'#ffe08a')).join('')).join('')
 const krathong=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path fill="#4f8a5c" d="M-26 0-34-12-18-7-12-18 0-8 12-18 18-7 34-12 26 0 18 10H-18Z"/>${lamp(0,-22,6,'#ffe08a')}</g>`
 return `<svg class="night20" viewBox="0 0 1440 600" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${wave(424,'#2d4c78')}<path fill="#0f1f38" d="M760 372Q800 432 880 436H1240Q1330 432 1380 348 1330 400 1250 404H880Q810 402 760 372Z"/>${sail}<g opacity=".5" fill="#ffc663">${[...Array(13)].map((_,i)=>`<rect x="${842+i*36}" y="${446+i%3*9}" width="12" height="${26+i%4*12}" rx="6" opacity="${.25+i%3*.15}"/>`).join('')}</g>${wave(478,'#26416a')}${krathong(690,486,1.1)}${krathong(1010,512,1.5)}${krathong(1310,500,1.2)}${krathong(330,500,1.3)}${wave(530,'#1f365a')}</svg>`
})()
/* ---------- page parts ---------- */
const tray20='<svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="206" r="190" fill="#8a5a24" opacity=".22"/><circle cx="200" cy="200" r="192" fill="#b97c33"/><circle cx="200" cy="200" r="180" fill="#dba958"/><g fill="none" stroke="#c48f3f" stroke-width="6" stroke-dasharray="13 7">'+[168,154,140,126,112,98,84,70,56].map((r,i)=>`<circle cx="200" cy="200" r="${r}" stroke-dashoffset="${i%2*10}"/>`).join('')+'</g></svg>'
let dish20=0
const say20=d=>`<h3>${lo9(d[1])}</h3><p>${lo9(d[2])}</p>`
function dishPick20(k){dish20=k;const s=story20[at20];document.querySelectorAll('.pha20 button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));$('#say20').innerHTML=say20(s.food[k])}
const nav20=()=>`<nav class="chap20" aria-label="${t('ຕອນຕ່າງໆ','Chapters')}">${chap20.map(([k,a])=>`<a href="#${k}">${lo9(a)}</a>`).join('')}</nav>`
const go20=(s,h,note)=>`<section class="b20 go20" id="travel"><h2>${h}</h2><ul>${s.ways.map(([p,a,f,d,x,l,k])=>`<li style="--k:${k}"><div class="lane20"><span>${lo9(f)}</span><i>${pic16(p)}</i></div><div class="tx20"><h3>${lo9(a)}</h3><strong>${lo9(d)}</strong><p>${lo9(x)}${l?` <a href="${l[2]}">${lo9(l)}</a>`:''}</p></div></li>`).join('')}</ul><p class="note20">${note}</p>${src20(s.goSrc)}</section>`
const hand20=(s,h)=>`<section class="b20 hand20" id="hands"><h2>${h}</h2><ul>${s.craft.map(([p,a,b])=>`<li>${pic16(p)}<h3>${lo9(a)}</h3><p>${lo9(b)}</p></li>`).join('')}</ul>${src20(s.craftSrc)}</section>`
const end20=(i,svg)=>{const n=P[i][+en],q=at(i),vn=encodeURI('contacts.html?'+decodeURIComponent(q));return `<section class="b20 end20">${svg}<div><h2>${t('ພ້ອມໄປ'+n+'ແລ້ວບໍ?','Ready for '+n+'?')}</h2><p><a class="btn" href="index.html?${q}&view=1">${t('ເບິ່ງທີ່ພັກ ແລະ ຄ່າໃຊ້ຈ່າຍ','Stays and costs')}</a><a href="${vn}">${t('ຫາຄົນຂັບ ຫຼື ໄກ້','Find a driver or guide')}</a><a href="guide.html?${q}#routes">${t('ເບິ່ງແຜນທ່ຽວ','See trip plans')}</a><a href="index.html">${t('ກັບໄປແຜນທີ່','Back to the map')}</a></p></div></section>`}
// a province with a page of its own design puts its builder here: make20[i]=()=>html, and its scroll work in tick20
const make20={},tick20=[]
function story20html(i){
 if(make20[i])return make20[i]()
 const s=story20[i],n=P[i][+en]
 return `<section class="open20">${scene20}<div><h1>${n}</h1><p>${lo9(s.line)}</p></div></section>
${nav20()}
<section class="b20 hist20" id="history"><h2>${t('ຈາກເມືອງຊວາ ຫາ ມໍລະດົກໂລກ','From Muang Sua to World Heritage')}</h2><div class="river20"><svg aria-hidden="true"><path class="w1"/><path class="w2"/><path class="w3" transform="translate(-9 0)"/><path class="w3 x" transform="translate(8 14)"/><g class="bt20"><path fill="#6b3a2a" d="M0-34Q15-12 13 12 10 30 0 36-10 30-13 12-15-12 0-34Z"/><path fill="#c8452d" d="M-9-10Q0-14 9-10V16Q0 20-9 16Z"/></g></svg><ol>${s.history.map(([y,a,b,p])=>`<li>${p?pic16(p):''}<div><b>${y}</b><h3>${lo9(a)}</h3><p>${lo9(b)}</p></div></li>`).join('')}</ol></div><p class="note20">${lo9(s.historyNote)}</p>${src20(s.historySrc)}</section>
${go20(s,t('ມາທາງໃດດີ?','Which way will you come?'),t('ຮອດແລ້ວ ເມືອງເກົ່າຍ່າງ ຫຼື ຂີ່ລົດຖີບໄດ້ໝົດ. ໄປໄກໃຊ້ຕຸກຕຸກ ຫຼື ແອັບ LOCA.','Once here, walk or cycle the old town. For longer trips take a tuk-tuk or use the LOCA app.'))}
<section class="b20 food20" id="food"><div class="tb20"><div class="pha20">${tray20}${s.food.map((d,k)=>`<button class="p${k}" aria-pressed="${k===dish20}" aria-label="${lo9(d[1])}" onclick="dishPick20(${k})">${pic16(d[0])}</button>`).join('')}</div><div><h2>${t('ນັ່ງອ້ອມພາເຂົ້ານຳກັນ','Sit down and eat with us')}</h2><p>${t('ແຕະຖ້ວຍທີ່ຢາກຊິມ.','Tap a dish to taste it.')}</p><div id="say20" aria-live="polite">${say20(s.food[dish20])}</div></div></div>${src20(s.foodSrc)}</section>
<section class="b20 alms20" id="ways"><h2>${t('ກ່ອນຕາເວັນຂຶ້ນ: ໃສ່ບາດ','Before sunrise: the alms round')}</h2><svg class="monks20" viewBox="0 0 900 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[...Array(9)].map((_,k)=>`<g transform="translate(${70+k*94} ${150-(k%3)*3}) scale(${1-(k%2)*.06})"><path fill="#e08a2c" d="M-18-84Q-26-40-24-8H22Q26-44 16-84Q0-94-18-84Z"/><path fill="#c56f1d" d="M-18-84Q4-60 20-30L22-8H8Q2-50-20-70Z"/><circle cx="0" cy="-102" r="14" fill="#8d5f43"/><ellipse cx="20" cy="-46" rx="12" ry="11" fill="#2c2a35"/><path fill="#4a4353" d="M9-52h22v6H9Z"/><path fill="#8d5f43" d="M-11-8h7V4h-7ZM5-8h7V4H5Z"/></g>`).join('')}</svg><dl>${s.alms.map(([a,b,c])=>`<div><dt>${t(a,b)}</dt><dd>${lo9(c)}</dd></div>`).join('')}</dl></section>
<section class="b20 feast20">${s.feasts.map(([g,d,a,b,c])=>`<article style="background:${art15[g][0]}" ${art15[g][2]?'class="dk"':''}>${pic15(g)}<div><time>${lo9(d)}</time><h3>${lo9(a)}</h3><p>${lo9(b)}</p>${c?`<small>${lo9(c)}</small>`:''}</div></article>`).join('')}${src20(s.tradSrc)}</section>
<section class="b20 see20" id="see"><h2>${t('ບ່ອນທີ່ຄົນມາຮອດແລ້ວຕ້ອງໄປ','Places people come here for')}</h2><div class="ph20"><figure><img src="1.jpg" alt="" loading="lazy" width="506" height="508"><figcaption>${t('ວັດຊຽງທອງ','Wat Xieng Thong')}</figcaption></figure><figure><img src="0.jpg" alt="" loading="lazy" width="506" height="508"><figcaption>${t('ຕາດກວາງຊີ','Kuang Si Falls')}</figcaption></figure></div>
<table><thead><tr><th>${t('ບ່ອນ','Place')}</th><th>${t('ຄົນຕ່າງປະເທດ','Visitors')}</th><th>${t('ຄົນລາວ','Lao')}</th></tr></thead><tbody>${s.see.map(([p,a,h,f,l,u])=>`<tr><th scope="row">${pic16(p)}<span><a target="_blank" rel="noopener" href="${TLP20+u}">${lo9(a)}</a><small>${h}</small></span></th><td>${f} ₭</td><td>${l?l+' ₭':t('ຟຣີ','Free')}</td></tr>`).join('')}</tbody></table><p class="note20">${t('ລາຄາໃໝ່ຕັ້ງແຕ່ 15 ພະຈິກ 2026 ຈາກເວັບທ່ອງທ່ຽວຫຼວງພະບາງ. ຫຼາຍເວັບຍັງຂຽນລາຄາເກົ່າ. ຫໍພິພິທະພັນອາດປິດບາງມື້, ຖາມກ່ອນໄປ.','New fees from 15 November 2026, from the Luang Prabang tourism site. Many guides still show the old ones. The museum may close on some days, so ask first.')}</p>
<div class="nk20">${pic16('trek')}<p><b>${t('ມີເວລາອີກ 2 ມື້?','Got two more days?')}</b> ${t('ຂຶ້ນໄປໜອງຂຽວ ປະມານ 140 ກມ. ເບິ່ງພູຫີນ ແລ້ວນັ່ງເຮືອຕໍ່ໄປເມືອງງອຍ 1 ຊົ່ວໂມງ.','Go up to Nong Khiaw, about 140 km, for the limestone peaks, then an hour by boat to Muang Ngoi.')}</p></div></section>
${hand20(s,t('ເບິ່ງມືຄົນເຮັດ','Watch it being made'))}
${end20(i,night20)}`
}
/* ---------- the river follows the years, and the boat follows your scroll ---------- */
let river20=null
function lay20(){
 const box=$('.river20');if(!box)return
 const W=box.clientWidth,H=box.clientHeight,wide=innerWidth>800,li=[...box.querySelectorAll('li')],r=box.getBoundingClientRect()
 const pts=[[wide?W/2:26,0],...li.map((e,k)=>{const b=e.getBoundingClientRect();return [wide?W/2+(k%2?-1:1)*-46:k%2?34:18,b.top-r.top+Math.min(b.height/2,70)]}),[wide?W/2:26,H]]
 let d=`M${pts[0]}`;for(let k=1;k<pts.length;k++){const [a,b]=pts[k-1],[x,y]=pts[k],m=(b+y)/2;d+=`C${a} ${m} ${x} ${m} ${x} ${y}`}
 const svg=box.querySelector('svg');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.querySelectorAll('path[class]').forEach(p=>p.setAttribute('d',d))
 const p=svg.querySelector('.w2'),len=p.getTotalLength(),tab=[];for(let k=0;k<=240;k++){const q=p.getPointAtLength(len*k/240);tab.push([q.y,len*k/240])}
 p.style.strokeDasharray=len;river20={box,p,len,tab,li,ys:pts.slice(1,-1).map(q=>q[1]),boat:svg.querySelector('.bt20')};move20()
}
let wait20=0
function move20(){
 wait20=0
 if(river20){const {box,p,len,tab,li,ys,boat}=river20,y=Math.max(0,Math.min(box.clientHeight,innerHeight*.58-box.getBoundingClientRect().top)),s=(tab.find(a=>a[0]>=y)||tab[240])[1],a=p.getPointAtLength(s),b=p.getPointAtLength(Math.min(len,s+6))
  p.style.strokeDashoffset=len-s;boat.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${s>len-7?180:Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+90})`);li.forEach((e,k)=>e.classList.toggle('on',y>=ys[k]-30))}
 tick20.forEach(f=>f())
 if(scrollY<innerHeight&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.scene20 [data-d]').forEach(g=>g.setAttribute('transform',`translate(0 ${(scrollY*g.dataset.d).toFixed(1)})`))
 const nav=$('.chap20'),on=chap20.map(c=>c[0]).filter(k=>document.getElementById(k).getBoundingClientRect().top<innerHeight*.4).pop()
 nav.querySelectorAll('a').forEach(a=>{const o=a.hash==='#'+on;if(o!==a.classList.contains('on')){a.classList.toggle('on',o);o?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');if(o)nav.scrollTo({left:a.offsetLeft-nav.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})
}
addEventListener('scroll',()=>{wait20||=requestAnimationFrame(move20)},{passive:true})
function run20(){if($('.river20')){lay20();new ResizeObserver(lay20).observe($('.river20'))}else move20()}
