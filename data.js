// รายการทั้งหมดในเว็บ: เพิ่มเกม ประเภท หรือม็อดที่ไฟล์นี้ไฟล์เดียว
const REPO='martinymercedez/HonMod';
const GAMES={
 hon:{name:'Heroes of Newerth',
  need:'ต้องมีโปรแกรม HoN Reborn Mod Launcher (Newerth Forge) ก่อน เข้าเว็บแล้วกด Download Launcher ใช้ฟรี',
  tool:{text:'โหลดโปรแกรมที่ kim22tv.blogspot.com',url:'https://kim22tv.blogspot.com'},
  steps:[['เข้าหน้า Custom Mod','เปิดโปรแกรม แล้วกด Custom Mod (.honmod) ด้านบนซ้าย'],['กด + ADD .honmod','อยู่ที่แถบเมนูด้านขวา'],['เลือกไฟล์ที่โหลดมา','เลือกไฟล์ .honmod แล้วดูว่าสวิตช์เปิดอยู่'],['กด APPLY MODS','ปุ่มสีม่วงด้านขวาบน รอจนเสร็จ'],['กด PLAY (ANIME)','ปุ่มด้านล่างของโปรแกรม แล้วเข้าเล่นได้เลย']],
  pics:[['forge',620,223,'หน้า Custom Mod ปุ่ม + ADD .honmod และ APPLY MODS อยู่ด้านขวาบน'],['forge-play',216,43,'ปุ่ม PLAY (ANIME) อยู่ด้านล่าง']],
  update:'มีรุ่นใหม่ไม่ต้องกลับมาโหลดที่นี่ กด CHECK UPDATES ในหน้า Custom Mod กดปุ่ม UPDATE แล้วกด APPLY MODS อีกครั้ง',
  help:[['เข้าเกมแล้วยังเป็นตัวเดิม','เช็กว่ากด APPLY MODS แล้ว เข้าเกมด้วยปุ่ม PLAY (ANIME) และเลือกสกินปกติของฮีโร่ ม็อดไม่เปลี่ยนสกินพิเศษ'],['ภาพหรือสกิลเพี้ยน','ดูว่ามีม็อดอื่นของฮีโร่ตัวเดียวกันเปิดอยู่ไหม ให้เปิดทีละตัว แล้วกด APPLY MODS อีกครั้ง'],['ไม่ขึ้นปุ่มอัปเดต','กด CHECK UPDATES ในโปรแกรม ถ้าเพิ่งมีรุ่นใหม่ ให้รอประมาณ 15 นาทีแล้วลองอีกครั้ง'],['เพื่อนเห็นม็อดของเราไหม','ไม่เห็น แต่ละคนต้องใส่ม็อดในเครื่องตัวเอง']]},
};
const TYPES={hero:'เปลี่ยนตัวละคร',thai:'ภาษาไทย',ui:'หน้าจอเกม',sound:'เสียง',other:'อื่น ๆ'};
// id = ชื่อรูปใน art/ (และ id ใน mods.json สำหรับ Heroes of Newerth), tag/file = Release กับชื่อไฟล์, c/d/t = สีพื้น/สีเข้ม/สีตัวอักษร
const MODS=[
{id:'marco',game:'hon',type:'hero',series:'One Piece',name:'Marco',for:'Amun-Ra',tag:'marco-1.0.0',file:'Marco-AmunRa.honmod',version:'1.0.0',date:'2026-12-28',c:'#3fb8e8',d:'#0d2a4d',t:'#04202e',say:'นกฟีนิกซ์แห่งกลุ่มโจรสลัดหนวดขาว ปีกไฟสีฟ้าทองกระพือจริง ท่าและเอฟเฟกต์ทำใหม่ทุกสกิล',
 skills:[['ฟีนิกซ์ดิ่งฟ้า','นกฟีนิกซ์พุ่งลงจากฟ้า ระเบิดเป็นไฟกับขนนก'],['ไฟวิ่ง','ไฟสีฟ้าวิ่งบนพื้นออกไป 8 ทาง'],['ปีกฟีนิกซ์','ปีกไฟกางอยู่ตลอด มีไฟลุกรอบตัว'],['เกิดใหม่','ล้มแล้วลุกจากกองไฟ พร้อมนกฟีนิกซ์พุ่งขึ้นฟ้า']]},
{id:'robin',game:'hon',type:'hero',series:'One Piece',name:'Nico Robin',for:'Pharaoh',tag:'robin-1.0.0',file:'NicoRobin-Pharaoh.honmod',version:'1.0.0',date:'2026-12-28',c:'#e87fae',d:'#3a1230',t:'#2b0d1c',say:'นักโบราณคดีแห่งกลุ่มหมวกฟางกับพลังผลฮานะฮานะ แขนและกลีบดอกไม้ผุดขึ้นทุกสกิล พร้อมเสียงพูด',
 skills:[['Double Clutch','แขนผุดขึ้นรอบตัวและคว้าศัตรู'],['กำแพงมือ','มือผุดจากพื้นล้อมศัตรูไว้'],['ดอกไม้บาน','ปล่อยดอกไม้ออกไปบานที่จุดหมาย'],['ปีกแห่งมือ','แขนยืดไปจับเป้าหมาย แล้วบินตามไปด้วยปีก']]},
{id:'garp',game:'hon',type:'hero',series:'One Piece',name:'Monkey D. Garp',for:'Behemoth',tag:'garp-1.0.1',file:'Garp-Behemoth.honmod',version:'1.0.1',date:'2026-12-27',c:'#d92b2b',d:'#1b1226',t:'#fff',say:'วีรบุรุษแห่งกองทัพเรือกับหมัดเคลือบฮาคิ สายฟ้าแดงดำทุกสกิล พร้อมเสียงพูดและเสียงหัวเราะ',
 skills:[['Blue Hole','ทุบพื้นจนกำแพงหินผุดขึ้นมาขวางทาง'],['หมัดฮาคิ','เคลือบหมัดด้วยฮาคิสีดำ แล้วต่อยแรงขึ้น'],['ฮาคิราชัน','สายฟ้าแดงฟาดรอบตัวเมื่อใช้สกิล'],['Galaxy Impact','กระโดดต่อยพื้น กางโดมกาแล็กซี']]},
{id:'nyxarion',game:'hon',type:'hero',series:'อื่น ๆ',name:'Nyxarion Nemesis',for:'Magebane',tag:'nyxarion-1.0.1',file:'Nyxarion-Nemesis-Magebane.honmod',version:'1.0.1',date:'2026-12-27',c:'#7a3fe0',d:'#140a26',t:'#fff',say:'อัศวินเกราะหนามแห่งสุริยคราสกับเคียวยักษ์ พูดภาษาไทยเสียงทุ้มเกรี้ยวกราด',
 skills:[['เผามานา','รอยเคียวไขว้ ดูดวิญญาณกลับมาหาตัว'],['จมสู่เงา','จมลงพื้น แล้วโผล่ขึ้นกลางหนาม'],['มงกุฎหนาม','หนามเงาหมุนล้อมรอบตัว'],['สุริยคราส','เคียวยักษ์ฟาดลงใต้ดวงอาทิตย์ดำ']]},
{id:'anya',game:'hon',type:'hero',series:'SPY×FAMILY',name:'Anya Forger',for:'Scout',tag:'anya-1.1.1',file:'Anya-Scount.honmod',version:'1.1.1',date:'2026-12-27',c:'#f7b3c2',d:'#8c2347',t:'#2b0d18',say:'เด็กน้อยจอมป่วนกับปืนของเล่นและลูกอม ท่าเดิน วิ่ง ตี และสกิลทำใหม่ทั้งหมด',
 skills:[['หายตัว','ระเบิดควันสีชมพู แล้วย่องหายไป'],['ตาสอดแนม','ปักอมยิ้มยักษ์ไว้เฝ้าแทน'],['ปลดอาวุธ','เอฟเฟกต์การ์ตูนสีชมพูตอนโดน'],['ยิงไกล','เล็งด้วยปืนของเล่น แล้วยิงลูกอมใส่']]},
{id:'law',game:'hon',type:'hero',series:'One Piece',name:'Trafalgar Law',for:'Chronos',tag:'v1.1',file:'Chonos-pack.honmod',version:'1.1.0',date:'2026-12-27',c:'#7fd0dc',d:'#0d4a5c',t:'#06242d',say:'หมอแห่งความตายชุดวาโนะ พร้อมดาบยาวและเสียงพูดของตัวเอง',
 skills:[['Shambles','พุ่งไปพร้อมเส้นลมสีฟ้า'],['ย้อนเวลา','สายฟ้าแล่นรอบตัว'],['คำสาป','หัวใจในลูกบาศก์'],['Room','กางโดมใหญ่ มีสายฟ้าวิ่งบนผิว']]},
{id:'usopp',game:'hon',type:'hero',series:'One Piece',name:'Usopp',for:'Forsaken Archer',tag:'v1.1',file:'Usopp-Forsaken-Archer.honmod',version:'1.1.0',date:'2026-12-27',c:'#f2c84b',d:'#2f5a1c',t:'#241c04',say:'พลซุ่มยิงกับหนังสติ๊กคู่ใจ ทุกสกิลเป็นพืชและเมล็ดสีเขียว',
 skills:[['กับดักพืช','พืชสามมิติงอกขึ้นมางับ'],['ยิงกระจาย','เมล็ดแตกออกเป็นหลายนัด'],['ต้นไม้ช่วยยิง','ปลูกพืชที่ยิงศัตรูให้'],['ฝูงหมาป่าใบไม้','หมาป่าวิ่งนำ เถาวัลย์งอกตามทาง']]},
{id:'silver-haired-exorcist',game:'hon',type:'hero',series:'อื่น ๆ',name:'Silver-Haired Exorcist',for:'Sir Benzington',tag:'v1.1',file:'Silver-Haired-Exorcist-Sir-Benzington.honmod',version:'1.1.0',date:'2026-12-27',c:'#a3262a',d:'#2a0a0c',t:'#fff',say:'หมอผีผมเงินถือหอก ไฟแดงทองกับยันต์ไล่ผี พูดภาษาญี่ปุ่น',
 skills:[['พุ่งแทง','ทิ้งไฟลุกไว้ตามทาง'],['ยันต์คุ้มกาย','ปลุกหอกด้วยเพลิงและยันต์'],['แทงทะลวง','รอยฟันเพลิงตอนโดน'],['ทัณฑ์สวรรค์','กระโดดหายไป แล้วตกลงมากระแทก']]},
];
// คิวตัวต่อไป เรียงจากบนลงล่าง: ทำเสร็จแล้วลบบรรทัดนั้นออก อยากสลับลำดับก็ย้ายบรรทัด (c = สีประจำตัว)
const QUEUE=[
{name:'Portgas D. Ace',for:'Pyromancer',series:'One Piece',c:'#ff7a2e'},
{name:'Franky',for:'Lodestone',series:'One Piece',c:'#35c4d6'},
{name:'Monkey D. Luffy',for:'Gauntlet',series:'One Piece',c:'#e23b36'},
{name:'Brook',for:'Rhapsody',series:'One Piece',c:'#a57be8'},
{name:'Jinbe',for:'Kraken',series:'One Piece',c:'#4b86e6'},
{name:'Sanji',for:'Drunken Master',series:'One Piece',c:'#f4c93c'},
];
