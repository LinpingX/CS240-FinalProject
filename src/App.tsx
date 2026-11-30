import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import ThemeSwitcher from './components/ThemeSwitcher'
import AboutPage from './pages/AboutPage'
import ExtendedPage from './pages/ExtendedPage'

type PreviewTab = 'extended' | 'about'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
})

/**
 * ตัวแสดงผลชั่วคราวสำหรับทดสอบหน้าของสมาชิก C (AboutPage & ExtendedPage)
 * ระหว่างรอไฟล์ router.tsx และ RootLayout จากสมาชิก A
 */
function App() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('extended')

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-base-100 text-base-content">
        <nav
          aria-label="เมนูสลับหน้าทดสอบของสมาชิก C"
          className="sticky top-0 z-30 border-b border-base-300 bg-base-100/95 backdrop-blur"
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="text-xl">
                🧭
              </span>
              <span className="text-base font-bold tracking-tight sm:text-lg">
                Kitchen Compass
              </span>
              <span className="badge badge-sm badge-ghost hidden sm:inline-flex">
                C Preview
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div role="tablist" aria-label="เลือกหน้าที่ต้องการดู" className="tabs tabs-box">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'extended'}
                  onClick={() => setActiveTab('extended')}
                  className={`tab min-h-11 px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    activeTab === 'extended' ? 'tab-active font-semibold' : ''
                  }`}
                >
                  Shopping List
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'about'}
                  onClick={() => setActiveTab('about')}
                  className={`tab min-h-11 px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    activeTab === 'about' ? 'tab-active font-semibold' : ''
                  }`}
                >
                  About Team
                </button>
              </div>

              <ThemeSwitcher />
            </div>
          </div>
        </nav>

        {activeTab === 'extended' ? <ExtendedPage /> : <AboutPage />}
      </div>
    </QueryClientProvider>
  )
}

export default App
