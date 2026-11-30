import ThemeSwitcher from '../components/ThemeSwitcher'
import { TEAM_MEMBERS, type Member } from '../data/members'

interface TechStackItem {
  name: string
  category: string
  purpose: string
}

const TECH_STACK: readonly TechStackItem[] = [
  {
    name: 'React 19 + Vite',
    category: 'Core UI & Build',
    purpose: 'พัฒนา SPA ด้วย Component สมัยใหม่และระบบ Build ที่รวดเร็ว',
  },
  {
    name: 'TypeScript',
    category: 'Type Safety',
    purpose: 'กำหนด Type/Interface ครบทุกจุด ลดข้อผิดพลาดระดับ Compile-time',
  },
  {
    name: 'React Router v7',
    category: 'Routing',
    purpose: 'จัดการเส้นทางแบบ Client-side ด้วย createBrowserRouter',
  },
  {
    name: 'TanStack Query v5',
    category: 'Server State',
    purpose: 'ดึงข้อมูล แคช และจัดการ Loading / Error / Retry จาก REST API',
  },
  {
    name: 'Zustand',
    category: 'Client State',
    purpose: 'จัดการสถานะฝั่งผู้ใช้ (Theme, รายการเช็กซื้อของ, ID คอลเลกชัน) พร้อม Persist',
  },
  {
    name: 'Tailwind CSS + DaisyUI',
    category: 'Styling & Theme',
    purpose: 'ออกแบบ UI ที่ Responsive ทุกหน้าจอ พร้อมระบบสลับธีม Light / Dark',
  },
]

const API_INFO = {
  name: 'TheMealDB',
  docsUrl: 'https://www.themealdb.com/api.php',
  reasons: [
    'เปิดใช้งานฟรีสำหรับการศึกษาโดยไม่ต้องขอ Key ซับซ้อน (Public Test Key 1)',
    'โครงสร้างข้อมูลครบทั้งชื่อเมนู รูปภาพ หมวดหมู่ ประเทศต้นกำเนิด วิธีทำ และส่วนผสมสูงสุด 20 รายการ',
    'มี Endpoint ครบสำหรับการค้นหา ดูรายละเอียดตาม ID และกรองตามหมวดหมู่ เหมาะกับฟีเจอร์ Shopping List Generator',
  ],
} as const

function MemberCard({ member }: { member: Member }) {
  return (
    <article className="card bg-base-100 border border-base-300 shadow-sm transition-shadow hover:shadow-md">
      <div className="card-body gap-4 p-5 sm:p-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="avatar shrink-0">
            <div className="w-24 rounded-2xl ring ring-primary/25 ring-offset-2 ring-offset-base-100">
              <img
                src={member.avatarUrl}
                alt={`รูปโปรไฟล์ของ ${member.fullName} (สมาชิก ${member.roleCode})`}
                width={96}
                height={96}
                loading="lazy"
                className="object-cover"
              />
            </div>
          </div>

          <div className="min-w-0 flex-1 text-center sm:text-left">
            <div className="mb-1 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="badge badge-primary badge-sm font-semibold">
                สมาชิก {member.roleCode}
              </span>
              <span className="badge badge-ghost badge-sm">
                รหัส {member.studentId}
              </span>
            </div>

            <h3 className="text-lg font-bold text-base-content break-words">
              {member.fullName}
            </h3>
            <p className="text-sm text-base-content/80">
              ชื่อเล่น: <span className="font-medium text-base-content">{member.nickname}</span>
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary break-words">
              {member.roleTitle}
            </p>
          </div>
        </div>

        <div className="divider my-0" />

        <div>
          <h4 className="mb-2 text-sm font-semibold text-base-content">
            หน้าที่ความรับผิดชอบ
          </h4>
          <ul className="space-y-1.5 text-sm text-base-content/80">
            {member.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

/**
 * หน้าเกี่ยวกับโปรเจกต์ Kitchen Compass:
 * แสดงข้อมูลทีมพัฒนา, แหล่งข้อมูล API (TheMealDB) และ Tech Stack ที่ใช้
 */
export function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-10">
      {/* Hero / Header */}
      <section className="rounded-2xl border border-base-300 bg-base-200/70 p-5 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-3">
            <span className="badge badge-outline badge-primary w-fit">
              CS240 Frontend Development
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl lg:text-4xl">
              เกี่ยวกับ Kitchen Compass
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-base-content/80 sm:text-base">
              เว็บแอปพลิเคชันแบบ Modern Decoupled SPA สำหรับค้นหาสูตรอาหาร จัดเก็บเมนูโปรด
              และสร้างรายการซื้อวัตถุดิบอัตโนมัติ (Shopping List Generator) จากสูตรที่เลือกไว้
            </p>
          </div>
          <div className="shrink-0 self-start">
            <ThemeSwitcher />
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section aria-labelledby="team-heading">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="team-heading" className="text-xl font-bold text-base-content sm:text-2xl">
              สมาชิกทีมพัฒนา (3 คน)
            </h2>
            <p className="text-sm text-base-content/80">
              แบ่งหน้าที่พัฒนาแบบแยกโมดูลเพื่อลด Conflict และทำงานร่วมกันผ่าน Git Flow
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      {/* API Attribution */}
      <section aria-labelledby="api-heading">
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body gap-4 p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="badge badge-secondary badge-sm mb-2">
                  API Attribution
                </span>
                <h2 id="api-heading" className="text-xl font-bold text-base-content sm:text-2xl">
                  ข้อมูลสูตรอาหารจาก {API_INFO.name}
                </h2>
              </div>

              <a
                href={API_INFO.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary min-h-11 w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                อ่านเอกสาร API ({API_INFO.name})
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <p className="text-sm text-base-content/80 sm:text-base">
              เหตุผลที่ทีมเลือกใช้ Public REST API ของ {API_INFO.name}:
            </p>
            <ul className="space-y-2 text-sm text-base-content/85">
              {API_INFO.reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="badge badge-xs badge-success mt-1.5 shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Tech Stack Summary */}
      <section aria-labelledby="stack-heading">
        <div className="mb-4">
          <h2 id="stack-heading" className="text-xl font-bold text-base-content sm:text-2xl">
            เทคโนโลยีที่ใช้ (Tech Stack)
          </h2>
          <p className="text-sm text-base-content/80">
            สถาปัตยกรรมแยกความรับผิดชอบชัดเจนระหว่าง Server State และ Client State
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className="card border border-base-300 bg-base-100 shadow-xs"
            >
              <div className="card-body gap-1.5 p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {tech.category}
                </span>
                <h3 className="text-base font-bold text-base-content">{tech.name}</h3>
                <p className="text-sm leading-relaxed text-base-content/80">
                  {tech.purpose}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AboutPage
