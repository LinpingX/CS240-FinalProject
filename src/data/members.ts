/**
 * ข้อมูลสมาชิกทีมพัฒนาโปรเจกต์ Kitchen Compass (CS240)
 * หมายเหตุ: กรุณาแก้ไขข้อมูล placeholder ด้านล่างให้เป็นข้อมูลจริงของสมาชิกทั้ง 3 คน
 * และวางรูปถ่ายจริงในโฟลเดอร์ public/members/ แล้วอัปเดตพาธใน avatarUrl
 */
export interface Member {
  id: string
  roleCode: 'A' | 'B' | 'C'
  fullName: string
  nickname: string
  studentId: string
  roleTitle: string
  responsibilities: readonly string[]
  avatarUrl: string
}

export const TEAM_MEMBERS: readonly Member[] = [
  {
    id: 'member-a',
    roleCode: 'A',
    fullName: '[ชื่อ-นามสกุล สมาชิก A]',
    nickname: '[ชื่อเล่น A]',
    studentId: '[รหัสนักศึกษา A]',
    roleTitle: 'Core Architecture & Discovery',
    responsibilities: [
      'วางโครงสร้างโปรเจกต์, Router และ RootLayout',
      'สร้าง API Client, TypeScript Types และหน้ารายการเมนู (Items Page)',
      'ออกแบบคอมโพเนนต์กลาง SkeletonCard และ ErrorState',
    ],
    avatarUrl: '/members/member-1.svg',
  },
  {
    id: 'member-b',
    roleCode: 'B',
    fullName: '[ชื่อ-นามสกุล สมาชิก B]',
    nickname: '[ชื่อเล่น B]',
    studentId: '[รหัสนักศึกษา B]',
    roleTitle: 'Recipe Details & Collection',
    responsibilities: [
      'พัฒนาหน้ารายละเอียดสูตรอาหาร (Detail Page)',
      'จัดการ Zustand Collection Store (เก็บเฉพาะรหัสเมนู)',
      'พัฒนาหน้าคอลเลกชันเมนูโปรด (Collection Page)',
    ],
    avatarUrl: '/members/member-2.svg',
  },
  {
    id: 'member-c',
    roleCode: 'C',
    fullName: '[ชื่อ-นามสกุล สมาชิก C]',
    nickname: '[ชื่อเล่น C]',
    studentId: '[รหัสนักศึกษา C]',
    roleTitle: 'Extended Features, UX & Deployment',
    responsibilities: [
      'พัฒนาหน้า About Page และหน้า Shopping List Generator (Extended Page)',
      'จัดการ Theme Switcher (Light/Dark) และตรวจ Responsive/Accessibility ทั้งเว็บ',
      'จัดทำเอกสาร README, ข้อมูลตัวอย่าง, สคริปต์นำเสนอ และตั้งค่า Deploy',
    ],
    avatarUrl: '/members/member-3.svg',
  },
]
