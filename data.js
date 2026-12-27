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
{id:'anya',game:'hon',type:'hero',series:'SPY×FAMILY',name:'Anya Forger',for:'Scout',tag:'v1.1',file:'Anya-Scount.honmod',version:'1.1',date:'2026-12-27',c:'#f7b3c2',d:'#8c2347',t:'#2b0d18',say:'เด็กน้อยจอมป่วนกับปืนของเล่นและลูกอม ท่าเดิน วิ่ง ตี และสกิลทำใหม่ทั้งหมด',
 skills:[['หายตัว','ระเบิดควันสีชมพู แล้วย่องหายไป'],['ตาสอดแนม','ปักอมยิ้มยักษ์ไว้เฝ้าแทน'],['ปลดอาวุธ','เอฟเฟกต์การ์ตูนสีชมพูตอนโดน'],['ยิงไกล','เล็งด้วยปืนของเล่น แล้วยิงลูกอมใส่']]},
{id:'law',game:'hon',type:'hero',series:'One Piece',name:'Trafalgar Law',for:'Chronos',tag:'v1.1',file:'Chonos-pack.honmod',version:'1.1',date:'2026-12-27',c:'#7fd0dc',d:'#0d4a5c',t:'#06242d',say:'หมอแห่งความตายชุดวาโนะ พร้อมดาบยาวและเสียงพูดของตัวเอง',
 skills:[['Shambles','พุ่งไปพร้อมเส้นลมสีฟ้า'],['ย้อนเวลา','สายฟ้าแล่นรอบตัว'],['คำสาป','หัวใจในลูกบาศก์'],['Room','กางโดมใหญ่ มีสายฟ้าวิ่งบนผิว']]},
{id:'usopp',game:'hon',type:'hero',series:'One Piece',name:'Usopp',for:'Forsaken Archer',tag:'v1.1',file:'Usopp-Forsaken-Archer.honmod',version:'1.1',date:'2026-12-27',wide:1,c:'#f2c84b',d:'#2f5a1c',t:'#241c04',say:'พลซุ่มยิงกับหนังสติ๊กคู่ใจ ทุกสกิลเป็นพืชและเมล็ดสีเขียว',
 skills:[['กับดักพืช','พืชสามมิติงอกขึ้นมางับ'],['ยิงกระจาย','เมล็ดแตกออกเป็นหลายนัด'],['ต้นไม้ช่วยยิง','ปลูกพืชที่ยิงศัตรูให้'],['ฝูงหมาป่าใบไม้','หมาป่าวิ่งนำ เถาวัลย์งอกตามทาง']]},
{id:'silver-haired-exorcist',game:'hon',type:'hero',series:'อื่น ๆ',name:'Silver-Haired Exorcist',for:'Sir Benzington',tag:'v1.1',file:'Silver-Haired-Exorcist-Sir-Benzington.honmod',version:'1.1',date:'2026-12-27',c:'#a3262a',d:'#2a0a0c',t:'#fff',say:'หมอผีผมเงินถือหอก ไฟแดงทองกับยันต์ไล่ผี พูดภาษาญี่ปุ่น',
 skills:[['พุ่งแทง','ทิ้งไฟลุกไว้ตามทาง'],['ยันต์คุ้มกาย','ปลุกหอกด้วยเพลิงและยันต์'],['แทงทะลวง','รอยฟันเพลิงตอนโดน'],['ทัณฑ์สวรรค์','กระโดดหายไป แล้วตกลงมากระแทก']]},
];
