# Kitchen Compass

เว็บแอปพลิเคชันแบบ **Modern Decoupled SPA** สำหรับค้นหาสูตรอาหาร จัดเก็บเมนูโปรด และสร้างรายการซื้อวัตถุดิบอัตโนมัติ (**Shopping List Generator**) พัฒนาในรายวิชา **CS240 Frontend Development**

- **Live Demo:** [https://cs240-finalproject.netlify.app](https://cs240-finalproject.netlify.app)
- **Repository:** [https://github.com/LinpingX/CS240-FinalProject](https://github.com/LinpingX/CS240-FinalProject)

---

## 1. ภาพรวมโปรเจกต์

**Kitchen Compass** ช่วยให้ผู้ใช้สามารถ:
1. ค้นหาและเลือกดูสูตรอาหาร กรองตามหมวดหมู่ และแบ่งหน้าผลลัพธ์ (Items Page)
2. ตรวจสอบรายละเอียดวัตถุดิบ ปริมาณ วิธีทำ และลิงก์วิดีโอ YouTube (Detail Page)
3. บันทึกเมนูที่สนใจเก็บไว้ในคอลเลกชันส่วนตัว (Collection Page)
4. สร้าง **Shopping List** อัตโนมัติจากเมนูในคอลเลกชัน โดยรวมวัตถุดิบที่ซ้ำกันข้ามสูตร นับจำนวนสูตรที่ใช้ร่วมกัน ติ๊กซื้อแล้ว คัดลอกรายการ และสลับธีม Light / Dark ได้ (Extended Page)

---

## 2. Public REST API ที่ใช้

- **ชื่อ API:** [TheMealDB](https://www.themealdb.com/)
- **เอกสาร API:** [https://www.themealdb.com/api.php](https://www.themealdb.com/api.php)
- **เหตุผลที่เลือกใช้:**
  - เปิดใช้งานฟรีสำหรับการศึกษาโดยใช้ Public Test Key (`1`)
  - มีข้อมูลสูตรอาหารครบทั้งชื่อเมนู รูปภาพ หมวดหมู่ ประเทศต้นกำเนิด วิธีทำ และฟิลด์ส่วนผสม-ปริมาณ (`strIngredient1..20`, `strMeasure1..20`)
  - มี Endpoint ครบสำหรับการค้นหา (`search.php`), กรองหมวดหมู่ (`filter.php`), ดึงหมวดหมู่ (`list.php?c=list`) และดึงรายละเอียดตาม ID (`lookup.php?i=...`)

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
│   └── responsive-checklist.md  # รายงานตรวจ Responsive & Accessibility
├── public/
│   ├── _redirects               # SPA fallback สำหรับ Netlify
│   └── members/                 # รูปโปรไฟล์สมาชิกทีมพัฒนา
├── sample-data/
│   └── themealdb.json           # ข้อมูลตัวอย่าง 40 เมนูจาก TheMealDB API
├── screenshots/
│   └── SCREENSHOTS.md           # Checklist การแคปหน้าจอส่งงาน
├── script/
│   └── fetch-sample.mjs         # สคริปต์ดึงข้อมูลตัวอย่างจาก TheMealDB
├── src/
│   ├── api/
│   │   └── mealApi.ts           # (A) ฟังก์ชันเรียก TheMealDB REST API
│   ├── components/
│   │   ├── ErrorState.tsx       # (A) คอมโพเนนต์แจ้ง Error พร้อมปุ่ม Retry
│   │   ├── FavoriteButton.tsx   # (B) ปุ่มบันทึก/ลบรายการโปรด
│   │   ├── IngredientList.tsx   # (B) แสดงรายการส่วนผสมในหน้า Detail
│   │   ├── ItemCard.tsx         # (A) การ์ดแสดงเมนูอาหาร
│   │   ├── SkeletonCard.tsx     # (A) Skeleton loading card
│   │   └── ThemeSwitcher.tsx    # (C) ปุ่มสลับธีม Light / Dark
│   ├── data/
│   │   └── members.ts           # (C) ข้อมูลสมาชิกทีมพัฒนา (interface Member)
│   ├── hooks/
│   │   ├── useCollectionMeals.ts # (B) ดึงข้อมูลเมนูในคอลเลกชันด้วย useQueries
│   │   ├── useMealDetail.ts     # (B) ดึงรายละเอียดเมนูเดียวด้วย useQuery
│   │   └── useShoppingList.ts   # (C) ดึงหลายเมนูด้วย useQueries และรวมส่วนผสม
│   ├── layouts/
│   │   └── RootLayout.tsx       # (A) โครงสร้าง Navbar, Outlet และ Footer
│   ├── pages/
│   │   ├── AboutPage.tsx        # (C) หน้าข้อมูลทีม, API Attribution, Tech Stack
│   │   ├── CollectionPage.tsx   # (B) หน้าคอลเลกชันเมนูโปรด
│   │   ├── DetailPage.tsx       # (B) หน้ารายละเอียดสูตรอาหาร
│   │   ├── ExtendedPage.tsx     # (C) หน้า Shopping List Generator
│   │   └── ItemsPage.tsx        # (A) หน้าค้นหา กรอง และแสดงเมนูทั้งหมด
│   ├── store/
│   │   ├── useCollectionStore.ts # (B) Zustand + persist เก็บ ids: string[]
│   │   ├── useShoppingStore.ts  # (C) Zustand + persist เก็บ checked: string[]
│   │   └── useThemeStore.ts     # (C) Zustand + persist เก็บ theme: 'light' | 'dark'
│   ├── types/
│   │   ├── meal.ts              # (A) Type/Interface ของ TheMealDB และ getIngredients
│   │   └── shopping.ts          # (C) Type สำหรับ AggregatedIngredient
│   ├── utils/
│   │   └── mealIngredients.ts   # (C) รวมส่วนผสมซ้ำและฟอร์แมตข้อความคัดลอก
│   ├── index.css                # Tailwind CSS v4 + DaisyUI v5
│   ├── main.tsx                 # Entry point (QueryClientProvider + RouterProvider)
│   └── router.tsx               # (A) React Router (createBrowserRouter)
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
| **Server State** | **TanStack Query v5** (`useQuery`, `useQueries`) | ข้อมูลสูตรอาหารและส่วนผสมจาก TheMealDB API | ใช้ `queryKey: ['meal', id]` ร่วมกันระหว่าง `DetailPage`, `CollectionPage`, และ `ExtendedPage` พร้อม `staleTime` เพื่อแชร์ Cache และจัดการ Loading/Error/Retry อัตโนมัติ |
| **Client State** | **Zustand** (+ `persist`) | 1. `ids: string[]` ใน `useCollectionStore` (B)<br>2. `theme` (`light` \| `dark`) ใน `useThemeStore` (C)<br>3. `checked: string[]` ใน `useShoppingStore` (C) | เก็บเฉพาะสถานะฝั่งเบราว์เซอร์และ ID เท่านั้น **ไม่เก็บ Object ข้อมูลเต็มจาก API ลงใน Store** |

---

## 6. หน้าที่ของสมาชิก (3 คน)

- **สมาชิก A:** วางโครงสร้างโปรเจกต์, `router.tsx`, `RootLayout`, `mealApi.ts`, `types/meal.ts`, `ItemsPage`, `ItemCard`, `SkeletonCard`, `ErrorState`
- **สมาชิก B:** `DetailPage`, `useMealDetail`, `useCollectionMeals`, `useCollectionStore` (เก็บเฉพาะ ID เมนู), `CollectionPage`, `FavoriteButton`, `IngredientList`
- **สมาชิก C:** `AboutPage`, `ExtendedPage` (Shopping List Generator + `useShoppingList` + `useShoppingStore`), `ThemeSwitcher` (`useThemeStore`), Responsive & Accessibility Audit/Polish, `README.md`, Sample Data, เอกสารนำเสนอ และ Deploy Config

---

## 7. การ Deploy (Vercel & Netlify)

โปรเจกต์ตั้งค่า SPA Fallback สำหรับ `createBrowserRouter` ไว้แล้วทั้ง `vercel.json` และ `public/_redirects`
สามารถดูขั้นตอนการ Deploy แบบทีละขั้นได้ที่ [docs/deploy-guide.md](docs/deploy-guide.md)
