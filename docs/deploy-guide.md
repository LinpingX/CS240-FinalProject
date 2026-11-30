# คู่มือการ Deploy โปรเจกต์ Kitchen Compass (Vercel & Netlify)

โปรเจกต์นี้เป็น Single Page Application (SPA) ที่ใช้ React Router (`createBrowserRouter`) จึงต้องตั้งค่า SPA Fallback เพื่อให้การเปิด URL ย่อยหรือกด Refresh หน้าเว็บไม่เกิด Error `404 Not Found` (ซึ่งตั้งค่าไว้ให้แล้วใน `vercel.json` และ `public/_redirects`)

---

## ก่อน Deploy (Pre-flight Checklist)

1. ตรวจสอบว่า Merge โค้ดของสมาชิก A, B, C เข้า `main` เรียบร้อยแล้ว
2. ตรวจสอบว่าใส่ข้อมูลสมาชิกจริงและรูปถ่ายใน `src/data/members.ts` และ `public/members/` แล้ว
3. ทดสอบ Build ในเครื่องให้ผ่านก่อน Push:
   ```bash
   npx tsc --noEmit
   npm run build
   npm run preview
   ```
4. ตรวจสอบว่า `vercel.json` และ `public/_redirects` อยู่ใน repository แล้ว

---

## วิธีที่ 1: Deploy บน Vercel (แนะนำ)

1. ไปที่ [https://vercel.com](https://vercel.com) และเข้าสู่ระบบด้วย **GitHub**
2. คลิก **Add New...** → **Project**
3. เลือก Repository **`LinpingX/CS240-FinalProject`** แล้วกด **Import**
4. ตรวจสอบการตั้งค่า Build (ปกติ Vercel ตรวจจับ Vite ให้อัตโนมัติ):
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./` (หรือโฟลเดอร์ที่เก็บ `package.json` หาก `package.json` อยู่ในโฟลเดอร์ย่อย `Project/` ให้ตั้ง Root Directory เป็น `Project`)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. กด **Deploy** และรอประมาณ 1–2 นาที
6. หลัง Deploy สำเร็จ ให้ทดสอบเปิดหน้าแรก แล้วลองกดเข้า `/about`, `/extended` และกด **Refresh (F5)** บนหน้านั้นเพื่อยืนยันว่า `vercel.json` rewrite ทำงานถูกต้อง
7. คัดลอก URL ที่ได้ไปใส่ในส่วน **Live Demo** ของไฟล์ `README.md`

---

## วิธีที่ 2: Deploy บน Netlify

1. ไปที่ [https://app.netlify.com](https://app.netlify.com) และเข้าสู่ระบบด้วย **GitHub**
2. คลิก **Add new site** → **Import an existing project** → เลือก **GitHub**
3. เลือก Repository **`LinpingX/CS240-FinalProject`**
4. ตั้งค่า Build Settings:
   - **Base directory:** ปล่อยว่าง (หรือใส่ `Project` หาก `package.json` อยู่ในโฟลเดอร์ `Project/`)
   - **Build command:** `npm run build`
   - **Publish directory:** `dist` (หรือ `Project/dist` ตาม Base directory)
5. กด **Deploy site**
6. หลัง Deploy สำเร็จ ไฟล์ `public/_redirects` (`/* /index.html 200`) จะถูกคัดลอกไปที่ `dist/_redirects` โดยอัตโนมัติ — ให้ลองเปิด URL ย่อยแล้วกด **Refresh (F5)** เพื่อตรวจสอบว่าไม่ติด 404
7. (ตัวเลือก) เปลี่ยนชื่อโดเมนได้ที่ **Site configuration → Change site name** และนำ URL ไปใส่ใน `README.md`
