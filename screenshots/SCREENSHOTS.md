# Checklist การแคปหน้าจอสำหรับส่งงาน Kitchen Compass

เก็บไฟล์ภาพไว้ในโฟลเดอร์ `screenshots/` นี้ (แนะนำตั้งชื่อตามหัวข้อด้านล่าง เช่น `01-items-desktop.png`)

## หน้าจอหลักที่ต้องแคป (Desktop 1280px)
- [ ] **Items Page (`01-items.png`):** หน้ารายการเมนูอาหาร ช่องค้นหา/กรองหมวดหมู่ และ Grid การ์ดเมนู
- [ ] **Detail Page (`02-detail.png`):** หน้ารายละเอียดสูตรอาหาร วิธีทำ รายการส่วนผสม และปุ่มบันทึกลงคอลเลกชัน
- [ ] **Collection Page (`03-collection.png`):** หน้าคอลเลกชันเมนูที่บันทึกไว้ (และ/หรือสถานะว่าง)
- [ ] **About Page (`04-about.png`):** หน้าแสดงข้อมูลสมาชิก 3 คน, API Attribution (TheMealDB) และ Tech Stack
- [ ] **Extended Page — Shopping List (`05-extended-shopping-list.png`):** หน้าสร้างรายการซื้อวัตถุดิบ แสดงจำนวนสูตรที่รวม, Checkbox ติ๊กซื้อแล้ว, Copy List, Clear Checked และ Theme Switcher

## สถานะ UI ที่จำเป็น (States)
- [ ] **Loading State (`06-loading-skeleton.png`):** ภาพขณะแสดง Skeleton / Spinner ระหว่างโหลดข้อมูลจาก TheMealDB API
- [ ] **Error State (`07-error-retry.png`):** ภาพขณะเกิดข้อผิดพลาด (เช่น ปิดเน็ตหรือใส่ ID ผิด) พร้อมแสดงข้อความแจ้งเตือนและปุ่ม Retry
- [ ] **Dark Theme (`08-dark-theme.png`):** ตัวอย่างหน้าจอเมื่อสลับเป็นธีม Dark ผ่าน Theme Switcher

## มุมมองมือถือ (Mobile 360px)
- [ ] **Mobile Items / Navbar (`09-mobile-items.png`):** หน้า Items และเมนูนำทางบนความกว้าง `360px` ไม่มี Horizontal Overflow
- [ ] **Mobile Extended / About (`10-mobile-extended.png`):** หน้า Shopping List หรือ About บนความกว้าง `360px` ปุ่มและตัวอักษรจัดเรียงอ่านง่าย
