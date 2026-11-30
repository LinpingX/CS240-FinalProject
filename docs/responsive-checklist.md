# รายงานการตรวจ Responsive & Accessibility (360px / 768px / 1280px)

## 1. ส่วนงานของสมาชิก C (แก้ไขครบถ้วนแล้ว)

- **Breakpoints (`360px` มือถือ / `768px` แท็บเล็ต / `1280px` เดสก์ท็อป)**
  - `AboutPage`: ใช้ Grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` สำหรับการ์ดสมาชิก และ `sm:grid-cols-2 lg:grid-cols-3` สำหรับ Tech Stack, ข้อความชื่อยาวใช้ `break-words` และ `min-w-0` ป้องกันการล้นจอบน 360px
  - `ExtendedPage`: เชื่อมกับ `useCollectionStore((s) => s.ids)` และ `ErrorState`, Toolbar ใช้ `grid-cols-1 md:grid-cols-12`, ปุ่ม `Copy List` / `Clear Checked` และปุ่ม Empty State ใช้ `w-full sm:w-auto` เรียงลงตัวบน 360px
- **Accessibility**
  - รูปภาพมี `alt` text ครบ, ปุ่ม/Checkbox/ชิปใช้ `min-h-11` (≥ 44px), มี `focus-visible:outline-2`, และใช้ `text-base-content/80` เพื่อรักษา Contrast ทั้ง Light และ Dark

---

## 2. การปรับปรุงเพิ่มเติมในไฟล์ของ A และ B (ดำเนินการหลังได้รับอนุมัติแล้ว)

### ไฟล์ของสมาชิก A
- [x] **`src/router.tsx`:** เชื่อม route `/extended` → `<ExtendedPage />` และ `/about` → `<AboutPage />`
- [x] **`src/layouts/RootLayout.tsx`:** เพิ่ม `<ThemeSwitcher />` ใน Navbar, ปรับเป็น `flex-wrap` รองรับมือถือ `360px` ไม่ให้เมนูแนวนอนล้นจอ, เพิ่ม `min-h-11` ให้ลิงก์เมนู และใช้ `bg-primary text-primary-content` เพื่อ Contrast ที่ดีทั้ง Light และ Dark
- [x] **`src/pages/ItemsPage.tsx`:** เพิ่ม `<label className="sr-only">` ให้ช่องค้นหา, ปรับ input/ปุ่มค้นหา/หมวดหมู่/Pagination เป็น `min-h-11` และ `shrink-0`
- [x] **`src/components/ItemCard.tsx`:** ปรับปุ่มหัวใจเป็น `min-h-11 min-w-11` พร้อม `aria-pressed={isFavorite}` และปุ่ม "ดูวิธีทำ" เป็น `min-h-11`
- [x] **`src/components/ErrorState.tsx`:** เพิ่ม `role="alert"` และปรับปุ่ม Retry เป็น `min-h-11`

### ไฟล์ของสมาชิก B
- [x] **`src/pages/DetailPage.tsx`:** ปรับปุ่มย้อนกลับเป็น `min-h-11`, เพิ่ม `flex-wrap` + `break-words` ในแถวหัวข้อสำหรับ `360px`, และเปลี่ยนลิงก์ YouTube เป็น `rel="noopener noreferrer"`
- [x] **`src/components/FavoriteButton.tsx`:** ปรับขนาดปุ่มเป็น `min-h-11` พร้อม focus ring
- [x] **`src/pages/CollectionPage.tsx`:** เพิ่ม `flex-wrap gap-3` ใน Header, ปรับปุ่มเป็น `min-h-11`, และเพิ่มปุ่มลิงก์ไปหน้า `/extended` ("สร้าง Shopping List")
