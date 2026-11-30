# Responsive & Accessibility Checklist (360px / 768px / 1280px)

## 1. ส่วนงานของสมาชิก C (ตรวจสอบและแก้ไขแล้ว)

- **Breakpoints (`360px` มือถือ / `768px` แท็บเล็ต / `1280px` เดสก์ท็อป)**
  - `AboutPage`: ใช้ Grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` สำหรับการ์ดสมาชิก และ `sm:grid-cols-2 lg:grid-cols-3` สำหรับ Tech Stack, ข้อความชื่อยาวใช้ `break-words` และ `min-w-0` ป้องกันการล้นจอบน 360px
  - `ExtendedPage`: ปุ่มตัวอย่างสูตรอาหารใช้ `whitespace-normal h-auto py-2` เพื่อห่อบรรทัดบน 360px, Toolbar ใช้ `grid-cols-1 md:grid-cols-12`, ปุ่ม `Copy List` / `Clear Checked` เต็มความกว้างบนมือถือ (`w-full sm:w-auto`)
- **Accessibility เบื้องต้น**
  - รูปภาพมี `alt` text ครบทุกจุด (avatar สมาชิก และรูปเมนูตัวอย่าง)
  - ปุ่ม, ลิงก์, Checkbox และ Tab ทุกตัวกำหนดขนาด Touch Target `min-h-11` (≥ 44px) บนมือถือ
  - มี `focus-visible:outline-2` ชัดเจนทั้งโหมด Light และ Dark
  - ใช้ `text-base-content/80` แทนสีจางเกินไป เพื่อรักษา Contrast ทั้งในธีม Light และ Dark
  - ใช้ `aria-pressed`, `aria-label`, `role="alert"`, `aria-busy`, `sr-only` สำหรับฟอร์มและสถานะโหลด/ผิดพลาด

---

## 2. Checklist ส่งต่อให้สมาชิก A และ B (ตรวจหลัง Merge)

### สำหรับสมาชิก A (`RootLayout`, `ItemsPage`, `SkeletonCard`, `ErrorState`)
- [ ] **Navbar (`RootLayout`) บน 360px:** เมนูนำทางไม่ล้นแนวนอน (ใช้ Hamburger menu / Drawer หรือ wrap ที่พอดี), ใส่ `<ThemeSwitcher />` ใน Navbar
- [ ] **Footer / Container (`RootLayout`):** มี `max-w-*` และ padding ซ้ายขวา (`px-4 sm:px-6 lg:px-8`) ไม่ชิดขอบจอบน 360px
- [ ] **ช่องค้นหา/ตัวกรอง (`ItemsPage`):** บน 360px เรียงแนวตั้ง (`flex-col` หรือ `grid-cols-1`), ปุ่มและ `<input>` สูงอย่างน้อย `min-h-11` (44px)
- [ ] **Grid การ์ดเมนู (`ItemsPage` & `SkeletonCard`):** ปรับคอลัมน์เป็น 1 คอลัมน์ (360px) → 2 คอลัมน์ (768px) → 3–4 คอลัมน์ (1280px) และรูปภาพมี `aspect-video` / `object-cover` พร้อม `alt`
- [ ] **ErrorState:** มี `role="alert"`, ข้อความอ่านง่ายทั้ง Light/Dark และปุ่ม Retry สูง `min-h-11`

### สำหรับสมาชิก B (`DetailPage`, `CollectionPage`)
- [ ] **Hero / Layout (`DetailPage`):** บน 360px รูปอาหารและรายละเอียดเรียงแนวตั้ง (`grid-cols-1 lg:grid-cols-2`), วิดีโอ/ลิงก์ YouTube ไม่ล้นจอ
- [ ] **ตาราง/รายการส่วนผสม (`DetailPage`):** ห่อข้อความได้ (`break-words`) ไม่มี Horizontal Scrollbar บน 360px
- [ ] **ปุ่มเพิ่ม/ลบคอลเลกชัน (`DetailPage` & `CollectionPage`):** Touch target ≥ 44px (`min-h-11`), มี `aria-pressed` หรือ label ชัดเจน
- [ ] **Collection Empty State (`CollectionPage`):** มีปุ่มพากลับไปหน้า Items และลิงก์ไปหน้า `/extended` (Shopping List)
- [ ] **Color Contrast (Light/Dark):** หลีกเลี่ยงสี `text-gray-*` แบบ hardcoded; ให้ใช้ token ของ DaisyUI (`text-base-content`, `bg-base-100`, `border-base-300`) เพื่อรองรับ Theme Switcher
