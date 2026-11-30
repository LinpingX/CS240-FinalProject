# รายงานการตรวจ Responsive & Accessibility (360px / 768px / 1280px)

## 1. ส่วนงานของสมาชิก C (แก้ไขในไฟล์ของ C เรียบร้อยแล้ว)

- **Breakpoints (`360px` มือถือ / `768px` แท็บเล็ต / `1280px` เดสก์ท็อป)**
  - `AboutPage`: ใช้ Grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` สำหรับการ์ดสมาชิก และ `sm:grid-cols-2 lg:grid-cols-3` สำหรับ Tech Stack, ข้อความชื่อยาวใช้ `break-words` และ `min-w-0` ป้องกันการล้นจอบน 360px, ลบ `<main>` ซ้อน `<main>` (ใช้ `<div>` แทน) เพื่อไม่ให้เกิด Double Padding ภายใต้ `RootLayout`
  - `ExtendedPage`: เชื่อมกับ `useCollectionStore((s) => s.ids)` และ `ErrorState`, Toolbar ใช้ `grid-cols-1 md:grid-cols-12`, ปุ่ม `Copy List` / `Clear Checked` และปุ่ม Empty State ใช้ `w-full sm:w-auto` เรียงลงตัวบน 360px
- **Accessibility**
  - รูปภาพมี `alt` text ครบ (avatar สมาชิก และรูปเมนูในชิป)
  - ปุ่ม, ลิงก์, Checkbox และชิปเมนูใช้ `min-h-11` (≥ 44px) บนมือถือ
  - มี `focus-visible:outline-2` ชัดเจนทั้งโหมด Light และ Dark
  - ใช้ `text-base-content/80` เพื่อรักษา Contrast ทั้ง Light และ Dark

---

## 2. ปัญหาที่พบจริงในไฟล์ของสมาชิก A และ B (Checklist สำหรับส่งต่อ/ขออนุมัติแก้)

### ไฟล์ของสมาชิก A
1. **`src/router.tsx` (จำเป็นต้องเชื่อมหน้าของ C):**
   - ปัจจุบัน route `/extended` และ `/about` ยังเป็น `<div>รอเพื่อน C มาใส่ ExtendedPage / AboutPage</div>` ต้องเปลี่ยนเป็น `<ExtendedPage />` และ `<AboutPage />`
2. **`src/layouts/RootLayout.tsx`:**
   - **360px Overflow / Wrapping:** `<header className="navbar ...">` มีโลโก้ `Kitchen Compass` และ `<ul className="menu menu-horizontal ...">` 4 เมนูอยู่บรรทัดเดียวกัน บนจอ `360px` เมนูจะล้นหรือบีบตกบรรทัด ควรเพิ่ม `flex-wrap` หรือทำ Mobile Menu (`dropdown` / `drawer`) และจัด `min-h-11` ให้ลิงก์นำทาง
   - **Active Contrast:** `navLinkClass` ใช้ `bg-primary text-white` ซึ่งบนธีม Dark ของ DaisyUI อาจทำให้ contrast ไม่สม่ำเสมอ แนะนำ `bg-primary text-primary-content`
   - **Theme Switcher:** ยังไม่มี `<ThemeSwitcher />` ใน Navbar ทำให้สลับธีมจากหน้า `/`, `/item/:id`, `/collection` ยังไม่ได้ และค่าธีมที่ persist จะยังไม่ถูก apply จนกว่าจะเข้าหน้าที่มี `ThemeSwitcher`
3. **`src/pages/ItemsPage.tsx`:**
   - ช่องค้นหา `<input>` ไม่มี `<label className="sr-only">` หรือ `aria-label`
   - ปุ่มหมวดหมู่และปุ่ม Pagination ใช้ `btn-sm` (~32px) เล็กกว่า Touch Target 44px บนมือถือ
4. **`src/components/ItemCard.tsx`:**
   - ปุ่มหัวใจ (`btn-circle btn-sm`) ขนาด 32×32px ต่ำกว่า 44px บนมือถือ และยังไม่มี `aria-pressed={isFavorite}`
5. **`src/components/ErrorState.tsx`:**
   - ควรเพิ่ม `role="alert"` และปรับปุ่ม Retry จาก `btn-sm` เป็น `min-h-11`

### ไฟล์ของสมาชิก B
1. **`src/pages/DetailPage.tsx`:**
   - ปุ่ม `← ย้อนกลับ` ใช้ `btn-sm` ต่ำกว่า 44px บนมือถือ
   - หัวข้อ `<div className="flex items-start justify-between gap-3">` ควรเพิ่ม `flex-wrap` เพื่อไม่ให้ชื่ออาหารยาวเบียด `FavoriteButton` บน `360px`
   - ลิงก์ YouTube ใช้ `rel="noreferrer"` ควรเปลี่ยนเป็น `rel="noopener noreferrer"`
2. **`src/components/FavoriteButton.tsx`:**
   - ปุ่มใช้ `btn-sm` ต่ำกว่า 44px บนมือถือ (`min-h-11` เหมาะกว่า)
3. **`src/pages/CollectionPage.tsx`:**
   - Header `คอลเลกชันของฉัน` + ปุ่ม `ลบทั้งหมด` ควรเพิ่ม `flex-wrap gap-3` สำหรับ `360px` และปุ่ม `ลบทั้งหมด` / ปุ่ม `ลองใหม่` / `ลบ` ใช้ `btn-sm` ต่ำกว่า 44px
   - แนะนำเพิ่มปุ่มลิงก์ไปหน้า `/extended` ("สร้าง Shopping List จากคอลเลกชันนี้") เมื่อมีรายการโปรด
