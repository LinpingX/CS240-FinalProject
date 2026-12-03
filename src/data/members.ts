/**
 * ข้อมูลสมาชิกทีมพัฒนาโปรเจกต์ Kitchen Compass (CS240)
 */
export interface Member {
  id: string
  roleCode: 'A' | 'B' | 'C'
  fullName: string
  nickname?: string
  studentId: string
  roleTitle: string
  responsibilities: readonly string[]
  avatarUrl: string
}

export const TEAM_MEMBERS: readonly Member[] = [
  {
    id: 'member-a',
    roleCode: 'A',
    fullName: 'Peerapol Nimkheaw',
    studentId: '1680706353',
    roleTitle: 'Core Architecture & Discovery',
    responsibilities: [
      'วางโครงสร้างโปรเจกต์, Router และ RootLayout',
      'สร้าง API Client, TypeScript Types และหน้ารายการเมนู (Items Page)',
      'ออกแบบคอมโพเนนต์กลาง SkeletonCard และ ErrorState',
    ],
    avatarUrl: '/members/peerapol.jpg',
  },
  {
    id: 'member-b',
    roleCode: 'B',
    fullName: 'Paphatson Watcharawongsri',
    studentId: '1680703335',
    roleTitle: 'Recipe Details & Collection',
    responsibilities: [
      'พัฒนาหน้ารายละเอียดสูตรอาหาร (Detail Page)',
      'จัดการ Zustand Collection Store (เก็บเฉพาะรหัสเมนู)',
      'พัฒนาหน้าคอลเลกชันเมนูโปรด (Collection Page)',
    ],
    avatarUrl: '/members/paphatson.jpg',
  },
  {
    id: 'member-c',
    roleCode: 'C',
    fullName: 'Pitipan Khamphukead',
    studentId: '1680706486',
    roleTitle: 'Extended Features, UX & Deployment',
    responsibilities: [
      'พัฒนาหน้า About Page และหน้า Shopping List Generator (Extended Page)',
      'จัดการ Theme Switcher (Light/Dark) และตรวจ Responsive/Accessibility ทั้งเว็บ',
      'จัดทำเอกสาร README, ข้อมูลตัวอย่าง, สคริปต์นำเสนอ และตั้งค่า Deploy',
    ],
    avatarUrl: '/members/pitipan.jpg',
  },
]
