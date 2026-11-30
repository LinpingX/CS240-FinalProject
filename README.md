# Kitchen Compass

เว็บแอปพลิเคชันแบบ **Modern Decoupled SPA** สำหรับค้นหาสูตรอาหาร จัดเก็บเมนูโปรด และสร้างรายการซื้อวัตถุดิบอัตโนมัติ (**Shopping List Generator**) พัฒนาในรายวิชา **CS240 Frontend Development**

- **Live Demo:** `[ใส่ลิงก์ Live Demo หลัง Deploy บน Vercel / Netlify]`
- **Repository:** [https://github.com/LinpingX/CS240-FinalProject](https://github.com/LinpingX/CS240-FinalProject)

---

## 1. ภาพรวมโปรเจกต์

**Kitchen Compass** ช่วยให้ผู้ใช้สามารถ:
1. ค้นหาและเลือกดูสูตรอาหารจากฐานข้อมูลสาธารณะ (Items Page)
2. ตรวจสอบรายละเอียดวัตถุดิบ วิธีทำ และแหล่งที่มาของสูตร (Detail Page)
3. บันทึกเมนูที่สนใจเก็บไว้ในคอลเลกชันส่วนตัว (Collection Page)
4. สร้าง **Shopping List** อัตโนมัติจากเมนูในคอลเลกชัน โดยรวมวัตถุดิบที่ซ้ำกันข้ามสูตร นับจำนวนสูตรที่ใช้ร่วมกัน ติ๊กซื้อแล้ว คัดลอกรายการ และสลับธีม Light / Dark ได้ (Extended Page)

---

## 2. Public REST API ที่ใช้

- **ชื่อ API:** [TheMealDB](https://www.themealdb.com/)
- **เอกสาร API:** [https://www.themealdb.com/api.php](https://www.themealdb.com/api.php)
- **เหตุผลที่เลือกใช้:**
  - เปิดใช้งานฟรีสำหรับการศึกษาโดยใช้ Public Test Key (`1`)
  - มีข้อมูลสูตรอาหารครบทั้งชื่อเมนู รูปภาพ หมวดหมู่ ประเทศต้นกำเนิด วิธีทำ และฟิลด์ส่วนผสม-ปริมาณ (`strIngredient1..20`, `strMeasure1..20`)
  - มี Endpoint สำหรับการค้นหา (`search.php`) กรองหมวดหมู่ (`filter.php`) และดึงรายละเอียดตาม ID (`lookup.php?i=...`)

---

## 3. วิธีติดตั้งและรันโปรเจกต์

### ข้อกำหนดเบื้องต้น
- Node.js เวอร์ชัน 20 ขึ้นไป
- npm

### ขั้นตอนการรัน
```bash
# 1. Clone repository
git clone https://github.com/LinpingX/CS240-FinalProject.git
cd CS240-FinalProject

# 2. ติดตั้ง dependencies
npm install

# 3. รันโหมดพัฒนา (Development Server)
npm run dev

# 4. ตรวจสอบ TypeScript และ ESLint
npx tsc --noEmit
npm run lint

# 5. Build สำหรับ Production และทดลอง Preview
npm run build
npm run preview
```

### สคริปต์ดึงข้อมูลตัวอย่างจาก API
สคริปต์ `script/fetch-sample.mjs` ใช้ดึงตัวอย่างสูตรอาหารจาก TheMealDB API (40 รายการ) มาบันทึกเป็นไฟล์ JSON ไว้ที่ `sample-data/themealdb.json`:
```bash
node script/fetch-sample.mjs
```

---

## 4. โครงสร้างโฟลเดอร์

```text
├── docs/
│   ├── deploy-guide.md          # ขั้นตอน Deploy บน Vercel และ Netlify
│   ├── presentation-outline.md  # Outline สไลด์นำเสนอ 15 นาที + สคริปต์พูด
│   └── responsive-checklist.md  # รายการตรวจ Responsive & Accessibility
├── public/
│   ├── _redirects               # SPA fallback สำหรับ Netlify
│   └── members/                 # รูปโปรไฟล์สมาชิก (Placeholder SVG)
├── sample-data/
│   └── themealdb.json           # ข้อมูลตัวอย่าง 40 เมนูจาก TheMealDB API
├── screenshots/
│   └── SCREENSHOTS.md           # Checklist การแคปหน้าจอส่งงาน
├── script/
│   └── fetch-sample.mjs         # สคริปต์ดึงข้อมูลตัวอย่างจาก TheMealDB
├── src/
│   ├── api/                     # (สมาชิก A) API client สำหรับเชื่อมต่อ TheMealDB
│   ├── components/              # คอมโพเนนต์ใช้ซ้ำ (เช่น ThemeSwitcher, SkeletonCard, ErrorState)
│   ├── data/
│   │   └── members.ts           # ข้อมูลสมาชิกทีมพัฒนา (interface Member)
│   ├── hooks/
│   │   └── useShoppingList.ts   # Custom hook (สมาชิก C) ดึงหลายเมนูด้วย useQueries
│   ├── layouts/                 # (สมาชิก A) RootLayout
│   ├── pages/
│   │   ├── AboutPage.tsx        # (สมาชิก C) หน้าข้อมูลทีม, API Attribution, Tech Stack
│   │   └── ExtendedPage.tsx     # (สมาชิก C) หน้า Shopping List Generator
│   ├── store/
│   │   ├── useShoppingStore.ts  # (สมาชิก C) Zustand + persist เก็บ checked: string[]
│   │   └── useThemeStore.ts     # (สมาชิก C) Zustand + persist เก็บ theme: 'light' | 'dark'
│   ├── types/
│   │   └── shopping.ts          # Type/Interface สำหรับสูตรอาหารและวัตถุดิบรวม
│   ├── utils/
│   │   └── mealIngredients.ts   # ฟังก์ชันดึง/รวมส่วนผสมซ้ำ และฟอร์แมตข้อความคัดลอก
│   ├── App.tsx                  # ตัวสลับพรีวิวชั่วคราวระหว่างรอ router.tsx จากสมาชิก A
│   ├── index.css                # Tailwind CSS v4 + DaisyUI v5
│   └── main.tsx                 # Entry point
├── .gitignore
├── package.json
├── tsconfig.app.json
├── vercel.json                  # SPA rewrite สำหรับ Vercel
└── vite.config.ts
```

---

## 5. สถาปัตยกรรม: Zustand vs TanStack Query

โปรเจกต์นี้แยกการจัดการ State ออกเป็น 2 ชั้นอย่างชัดเจน:

| ประเภท State | เครื่องมือ | ข้อมูลที่จัดเก็บ | เหตุผล |
|---|---|---|---|
| **Server State** | **TanStack Query v5** (`useQuery`, `useQueries`) | ข้อมูลสูตรอาหารและส่วนผสมจาก TheMealDB API | จัดการ Cache (`queryKey: ['meal', id]`), `staleTime`, สถานะ Loading / Error และการ Retry อัตโนมัติ |
| **Client State** | **Zustand** (+ `persist`) | 1. ID เมนูในคอลเลกชัน (B)<br>2. `theme` (`light` \| `dark`) (C)<br>3. `checked: string[]` รายการที่ติ๊กซื้อแล้ว (C) | เก็บเฉพาะสถานะฝั่งเบราว์เซอร์และ ID เท่านั้น **ไม่เก็บ Object ข้อมูลเต็มจาก API ลงใน Store** |

---

## 6. หน้าที่ของสมาชิก (3 คน)

- **สมาชิก A:** วางโครงสร้างโปรเจกต์, `router.tsx`, `RootLayout`, API Client, Base Types, `ItemsPage`, `SkeletonCard`, `ErrorState`
- **สมาชิก B:** `DetailPage`, Zustand Collection Store (เก็บเฉพาะ ID เมนู), `CollectionPage`
- **สมาชิก C:** `AboutPage`, `ExtendedPage` (Shopping List Generator + `useShoppingList` + `useShoppingStore`), `ThemeSwitcher` (`useThemeStore`), Responsive & Accessibility Polish, `README.md`, Sample Data, เอกสารนำเสนอ และ Deploy Config

---

## 7. การ Deploy (Vercel & Netlify)

โปรเจกต์ตั้งค่า SPA Fallback สำหรับ `createBrowserRouter` ไว้แล้วทั้ง `vercel.json` และ `public/_redirects`
สามารถดูขั้นตอนการ Deploy แบบทีละขั้นได้ที่ [docs/deploy-guide.md](docs/deploy-guide.md)
