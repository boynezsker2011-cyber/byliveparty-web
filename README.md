# byliveparty.com

เว็บ HTML/CSS/JS ธรรมดา ไฟล์ที่เผยแพร่อยู่ใน `dist/` ไม่ต้องติดตั้งแพ็กเกจเพิ่ม ใช้แค่ Node.js

**อ่าน [HANDOFF.md](HANDOFF.md) ก่อนแก้ทุกครั้ง** มีกติกา สถานะ และงานค้าง repo นี้เป็นซอร์สกลางที่เดียวของเว็บ

| งาน | คำสั่ง |
|---|---|
| ดูตัวอย่างในเครื่อง | `node tools/preview.cjs` แล้วเปิด http://localhost:4173/ |
| ตรวจลิงก์ SEO และไฟล์ดาวน์โหลด | `node tools/check.cjs --online` |
| ดึงซอร์สล่าสุดเมื่อเครื่องไม่มี Git | `tools/sync.ps1 get <โฟลเดอร์ว่าง>` |
| แพ็กงานเพื่ออัปโหลดเมื่อเครื่องไม่มี Git | `tools/sync.ps1 pack <โฟลเดอร์>` แล้วอัปโหลด `site.zip` ที่หน้าแรกของ repo |
| แก้ข้อความหน้าเกม | แก้ `tools/build-games.cjs` แล้วรัน `node tools/build-games.cjs` |
| เปลี่ยนไฟล์ติดตั้งเป็นเวอร์ชันใหม่ | อัปโหลดขึ้น GitHub Releases ก่อน แล้วรัน `node tools/set-release.cjs 0.7.0 "ที่อยู่ไฟล์.exe"` |

- หน้าใน `dist/games/` และ `dist/en/games/` สร้างจากสคริปต์ อย่าแก้ตรง ๆ
- แก้เนื้อหาหน้าไหน ให้เปลี่ยน `lastmod` ของหน้านั้นใน `dist/sitemap.xml` ด้วย
- แก้ไฟล์ CSS หรือ JS ให้เพิ่มเลข `?v=` ในหน้าที่เรียกใช้

## DNS (จดไว้ 2026-12-26 ก่อนย้าย)

- `byliveparty.com` A `162.159.143.30` และ `172.66.3.26` (เว็บเดิมบน ChatGPT Sites ใช้ย้อนกลับได้)
- `byliveparty.com` TXT สำหรับยืนยัน TikTok: ห้ามลบ
- `api.byliveparty.com` A ชี้ไป VPS: **ห้ามแก้**
- nameserver: orderbox-dns.com **ห้ามย้าย** เพราะ API ใช้โซนเดียวกัน
