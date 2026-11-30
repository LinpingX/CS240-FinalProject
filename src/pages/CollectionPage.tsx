import { Link } from 'react-router'
import { useCollectionStore } from '../store/useCollectionStore'
import { useCollectionMeals } from '../hooks/useCollectionMeals'
import { ItemCard } from '../components/ItemCard'
import { SkeletonCard } from '../components/SkeletonCard'

export default function CollectionPage() {
  const count = useCollectionStore((s) => s.ids.length)
  const remove = useCollectionStore((s) => s.remove)
  const ids = useCollectionStore((s) => s.ids)
  const items = useCollectionMeals()

  const handleClear = () => {
    if (window.confirm('ต้องการลบเมนูทั้งหมดในคอลเลกชันหรือไม่?')) {
      ids.forEach((id) => remove(id))
    }
  }

  if (count === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="mb-2 text-2xl font-bold">คอลเลกชันยังว่างอยู่</h1>
        <p className="mb-4 text-base-content/70">
          กดปุ่ม Save ที่เมนูที่ชอบ แล้วจะมาแสดงที่นี่
        </p>
        <Link to="/" className="btn btn-primary">
          ไปเลือกเมนู
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          คอลเลกชันของฉัน ({count} รายการ)
        </h1>
        <button
          type="button"
          className="btn btn-outline btn-error btn-sm"
          onClick={handleClear}
        >
          ลบทั้งหมด
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map(({ id, query }) => {
          if (query.isLoading) return <SkeletonCard key={id} />

          if (query.isError) {
            return (
              <div key={id} className="card bg-base-200 p-4">
                <p className="mb-3 text-sm">โหลดเมนู {id} ไม่สำเร็จ</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => query.refetch()}
                  >
                    ลองใหม่
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => remove(id)}
                  >
                    ลบ
                  </button>
                </div>
              </div>
            )
          }

          if (!query.data) {
            return (
              <div key={id} className="card bg-base-200 p-4">
                <p className="mb-3 text-sm">ไม่พบเมนู {id}</p>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => remove(id)}
                >
                  ลบออกจากคอลเลกชัน
                </button>
              </div>
            )
          }

          return <ItemCard key={id} meal={query.data} />
        })}
      </div>
    </div>
  )
}
