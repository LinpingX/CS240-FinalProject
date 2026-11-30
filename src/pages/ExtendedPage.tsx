import { useMemo, useState } from 'react'
import ThemeSwitcher from '../components/ThemeSwitcher'
import { useShoppingList } from '../hooks/useShoppingList'
import { useShoppingStore } from '../store/useShoppingStore'
import type { AggregatedIngredient } from '../types/shopping'
import { formatShoppingListText } from '../utils/mealIngredients'

interface SampleMealOption {
  id: string
  label: string
}

const SAMPLE_MEAL_OPTIONS: readonly SampleMealOption[] = [
  { id: '52772', label: 'Teriyaki Chicken Casserole' },
  { id: '52874', label: 'Beef and Mustard Pie' },
  { id: '52977', label: 'Corba (Lentil Soup)' },
  { id: '52802', label: 'Fish Pie' },
]

const DEFAULT_DEMO_IDS: readonly string[] = ['52772', '52874', '52977']

type SortOrder = 'recipes' | 'name'

interface ExtendedPageProps {
  /**
   * ส่ง IDs จาก Collection Store ของสมาชิก B เมื่อพร้อมใช้งาน
   * หากยังไม่ส่งเข้ามา จะใช้โหมดทดสอบด้วย ID ตัวอย่างแทนอัตโนมัติ
   */
  collectionIds?: readonly string[]
}

function ShoppingListSkeleton() {
  return (
    <div aria-busy="true" aria-label="กำลังโหลดรายการวัตถุดิบ" className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="skeleton h-20 w-full rounded-xl" />
        <div className="skeleton h-20 w-full rounded-xl" />
        <div className="skeleton h-20 w-full rounded-xl" />
      </div>
      <div className="space-y-2.5">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="skeleton h-16 w-full rounded-xl" />
        ))}
      </div>
    </div>
  )
}

function IngredientRow({
  item,
  isChecked,
  onToggle,
}: {
  item: AggregatedIngredient
  isChecked: boolean
  onToggle: (key: string) => void
}) {
  const inputId = `ingredient-${item.key.replace(/[^a-z0-9]+/gi, '-')}`

  return (
    <li
      className={`rounded-xl border transition-colors ${
        isChecked
          ? 'border-base-300/70 bg-base-200/60 opacity-75'
          : 'border-base-300 bg-base-100 hover:border-primary/40'
      }`}
    >
      <label
        htmlFor={inputId}
        className="flex min-h-14 cursor-pointer items-start gap-3 p-3.5 sm:items-center sm:gap-4 sm:p-4"
      >
        <input
          id={inputId}
          type="checkbox"
          checked={isChecked}
          onChange={() => onToggle(item.key)}
          className="checkbox checkbox-primary mt-0.5 h-6 w-6 shrink-0 sm:mt-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`text-base font-semibold break-words ${
                isChecked ? 'line-through text-base-content/60' : 'text-base-content'
              }`}
            >
              {item.name}
            </span>

            <span
              className={`badge badge-sm ${
                item.recipeCount > 1 ? 'badge-secondary font-semibold' : 'badge-ghost'
              }`}
            >
              ใช้ {item.recipeCount} สูตร
            </span>
          </div>

          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-base-content/80 sm:text-sm">
            {item.measures.map((entry, idx) => (
              <span key={`${entry.mealId}-${idx}`} className="break-words">
                <span className="font-medium text-base-content">{entry.measure}</span>{' '}
                <span>({entry.mealName})</span>
              </span>
            ))}
          </div>
        </div>
      </label>
    </li>
  )
}

/**
 * หน้า Extended Page: Shopping List Generator
 * รวมส่วนผสมจากเมนูในคอลเลกชันด้วย TanStack Query (useQueries)
 * และเก็บสถานะการติ๊กซื้อแล้วใน Zustand (useShoppingStore)
 */
export function ExtendedPage({ collectionIds }: ExtendedPageProps) {
  const isUsingExternalStore = collectionIds !== undefined
  const [demoIds, setDemoIds] = useState<string[]>([...DEFAULT_DEMO_IDS])
  const [searchTerm, setSearchTerm] = useState('')
  const [hideChecked, setHideChecked] = useState(false)
  const [sortOrder, setSortOrder] = useState<SortOrder>('recipes')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  const activeIds = isUsingExternalStore ? collectionIds : demoIds

  const checked = useShoppingStore((state) => state.checked)
  const toggleItem = useShoppingStore((state) => state.toggleItem)
  const clearChecked = useShoppingStore((state) => state.clearChecked)

  const {
    uniqueIds,
    meals,
    ingredients,
    isLoading,
    isFetching,
    isError,
    failedIds,
    errorMessage,
    retryAll,
  } = useShoppingList(activeIds)

  const checkedSet = useMemo(() => new Set(checked), [checked])

  const checkedInCurrentListCount = useMemo(
    () => ingredients.filter((item) => checkedSet.has(item.key)).length,
    [ingredients, checkedSet],
  )

  const visibleIngredients = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    const filtered = ingredients.filter((item) => {
      if (hideChecked && checkedSet.has(item.key)) return false
      if (!normalizedSearch) return true
      return (
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.mealNames.some((mealName) =>
          mealName.toLowerCase().includes(normalizedSearch),
        )
      )
    })

    return [...filtered].sort((a, b) => {
      if (sortOrder === 'name') {
        return a.name.localeCompare(b.name)
      }
      if (b.recipeCount !== a.recipeCount) {
        return b.recipeCount - a.recipeCount
      }
      return a.name.localeCompare(b.name)
    })
  }, [ingredients, searchTerm, hideChecked, checkedSet, sortOrder])

  const toggleDemoId = (id: string): void => {
    setDemoIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleCopyList = async (): Promise<void> => {
    if (ingredients.length === 0) return

    const text = formatShoppingListText(ingredients, checked)
    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus('copied')
      window.setTimeout(() => setCopyStatus('idle'), 2500)
    } catch {
      setCopyStatus('error')
      window.setTimeout(() => setCopyStatus('idle'), 2500)
    }
  }

  const progressPercent =
    ingredients.length > 0
      ? Math.round((checkedInCurrentListCount / ingredients.length) * 100)
      : 0

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Header */}
      <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-base-300 bg-base-200/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="space-y-1.5">
          <span className="badge badge-primary badge-outline">
            Extended Feature
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl">
            Shopping List Generator
          </h1>
          <p className="text-sm text-base-content/80 sm:text-base">
            รวมส่วนผสมจากสูตรอาหารในคอลเลกชันอัตโนมัติ นับจำนวนสูตรที่ใช้ร่วมกัน และติ๊กซื้อแล้วได้ทันที
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-start sm:self-center">
          <ThemeSwitcher />
        </div>
      </header>

      {/* Demo mode selector while waiting for Member B's collection store */}
      {!isUsingExternalStore && (
        <section
          aria-label="ชุดข้อมูลทดสอบระหว่างรอ Store ของสมาชิก B"
          className="mb-6 rounded-2xl border border-info/40 bg-info/10 p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-sm font-bold text-base-content sm:text-base">
                  โหมดทดสอบด้วย ID ตัวอย่าง (รอเชื่อม Collection Store ของสมาชิก B)
                </h2>
                <p className="text-xs text-base-content/80 sm:text-sm">
                  เลือกหรือยกเลิกเมนูตัวอย่างด้านล่าง เพื่อดูการรวมวัตถุดิบซ้ำและการจัดการ Cache ของ TanStack Query
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setDemoIds([...DEFAULT_DEMO_IDS])}
                  className="btn btn-sm btn-outline min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  รีเซ็ตตัวอย่าง
                </button>
                <button
                  type="button"
                  onClick={() => setDemoIds([])}
                  className="btn btn-sm btn-ghost min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  ทดสอบหน้าว่าง
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {SAMPLE_MEAL_OPTIONS.map((sample) => {
                const active = demoIds.includes(sample.id)
                return (
                  <button
                    key={sample.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleDemoId(sample.id)}
                    className={`btn btn-sm h-auto min-h-11 max-w-full whitespace-normal py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      active ? 'btn-primary' : 'btn-outline bg-base-100'
                    }`}
                  >
                    <span>{active ? '✓' : '+'}</span>
                    <span>{sample.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Empty State */}
      {uniqueIds.length === 0 && (
        <section className="card border border-dashed border-base-300 bg-base-100 p-8 text-center sm:p-12">
          <div className="mx-auto max-w-md space-y-3">
            <p className="text-4xl" aria-hidden="true">
              🛒
            </p>
            <h2 className="text-xl font-bold text-base-content">
              ยังไม่มีเมนูในรายการสำหรับสร้าง Shopping List
            </h2>
            <p className="text-sm text-base-content/75">
              เพิ่มสูตรอาหารที่สนใจลงในคอลเลกชันของคุณก่อน แล้วระบบจะรวบรวมวัตถุดิบทั้งหมดให้อัตโนมัติที่นี่
            </p>
            {!isUsingExternalStore && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setDemoIds([...DEFAULT_DEMO_IDS])}
                  className="btn btn-primary min-h-11"
                >
                  โหลด 3 สูตรตัวอย่างเพื่อทดสอบ
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Loading State */}
      {uniqueIds.length > 0 && isLoading && <ShoppingListSkeleton />}

      {/* Full Error State */}
      {uniqueIds.length > 0 && !isLoading && isError && (
        <section
          role="alert"
          className="card border border-error/40 bg-error/10 p-6 text-center sm:p-8"
        >
          <div className="mx-auto max-w-md space-y-3">
            <h2 className="text-lg font-bold text-error sm:text-xl">
              ไม่สามารถโหลดข้อมูลวัตถุดิบได้
            </h2>
            <p className="text-sm text-base-content/80">
              {errorMessage ?? 'กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่อีกครั้ง'}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => void retryAll()}
                className="btn btn-error min-h-11"
              >
                ลองใหม่อีกครั้ง (Retry)
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Loaded State */}
      {uniqueIds.length > 0 && !isLoading && !isError && (
        <div className="space-y-6">
          {/* Partial Error Banner */}
          {failedIds.length > 0 && (
            <div role="alert" className="alert alert-warning flex-wrap justify-between">
              <span className="text-sm">
                โหลดข้อมูลไม่สำเร็จ {failedIds.length} สูตร (รหัส: {failedIds.join(', ')})
              </span>
              <button
                type="button"
                onClick={() => void retryAll()}
                className="btn btn-sm btn-warning btn-outline min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warning"
              >
                ลองใหม่
              </button>
            </div>
          )}

          {/* Summary Stats */}
          <section
            aria-label="สรุปรายการซื้อของ"
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            <div className="rounded-xl border border-base-300 bg-base-100 p-4 shadow-xs">
              <p className="text-xs font-medium text-base-content/80">จำนวนสูตรที่รวม</p>
              <p className="mt-1 text-2xl font-bold text-primary">{meals.length} สูตร</p>
            </div>

            <div className="rounded-xl border border-base-300 bg-base-100 p-4 shadow-xs">
              <p className="text-xs font-medium text-base-content/80">
                วัตถุดิบรวม (หลังรวมซ้ำ)
              </p>
              <p className="mt-1 text-2xl font-bold text-base-content">
                {ingredients.length} รายการ
              </p>
            </div>

            <div className="rounded-xl border border-base-300 bg-base-100 p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs font-medium text-base-content/80">
                <span>ซื้อแล้ว</span>
                <span>{progressPercent}%</span>
              </div>
              <p className="mt-1 text-2xl font-bold text-success">
                {checkedInCurrentListCount} / {ingredients.length}
              </p>
              <progress
                className="progress progress-success mt-2 w-full"
                value={checkedInCurrentListCount}
                max={Math.max(ingredients.length, 1)}
              />
            </div>
          </section>

          {/* Selected Meals Chips */}
          {meals.length > 0 && (
            <section aria-label="เมนูที่นำมาสร้างรายการซื้อของ">
              <h2 className="mb-2 text-sm font-semibold text-base-content/80">
                เมนูที่รวมอยู่ในรายการนี้ ({meals.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {meals.map((meal) => (
                  <div
                    key={meal.id}
                    className="flex items-center gap-2 rounded-full border border-base-300 bg-base-100 py-1 pr-3 pl-1.5 text-xs sm:text-sm"
                  >
                    {meal.thumbUrl && (
                      <img
                        src={meal.thumbUrl}
                        alt={meal.name}
                        width={28}
                        height={28}
                        className="h-7 w-7 rounded-full object-cover"
                      />
                    )}
                    <span className="font-medium text-base-content">{meal.name}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Toolbar: Search, Filter, Sort, Actions */}
          <section className="flex flex-col gap-3 rounded-xl border border-base-300 bg-base-100 p-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="md:col-span-5">
                <label htmlFor="shopping-search" className="sr-only">
                  ค้นหาวัตถุดิบหรือชื่อสูตร
                </label>
                <input
                  id="shopping-search"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="ค้นหาวัตถุดิบหรือชื่อเมนู..."
                  className="input input-bordered min-h-11 w-full"
                />
              </div>

              <div className="md:col-span-4">
                <label htmlFor="shopping-sort" className="sr-only">
                  เรียงลำดับวัตถุดิบ
                </label>
                <select
                  id="shopping-sort"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="select select-bordered min-h-11 w-full"
                >
                  <option value="recipes">เรียงตามที่ใช้หลายสูตรก่อน</option>
                  <option value="name">เรียงตามชื่อวัตถุดิบ (A-Z)</option>
                </select>
              </div>

              <div className="flex items-center md:col-span-3">
                <label className="label min-h-11 w-full cursor-pointer justify-start gap-2.5 rounded-lg border border-base-300 px-3">
                  <input
                    type="checkbox"
                    checked={hideChecked}
                    onChange={(e) => setHideChecked(e.target.checked)}
                    className="checkbox checkbox-sm checkbox-primary"
                  />
                  <span className="label-text text-sm">ซ่อนที่ซื้อแล้ว</span>
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-base-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-base-content/80 sm:text-sm">
                แสดง {visibleIngredients.length} จาก {ingredients.length} รายการ
                {isFetching && ' (กำลังอัปเดตข้อมูล...)'}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => void handleCopyList()}
                  disabled={ingredients.length === 0}
                  className="btn btn-primary btn-sm min-h-11 w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {copyStatus === 'copied'
                    ? '✓ คัดลอกรายการแล้ว'
                    : copyStatus === 'error'
                      ? 'คัดลอกไม่สำเร็จ'
                      : 'Copy List'}
                </button>

                <button
                  type="button"
                  onClick={clearChecked}
                  disabled={checked.length === 0}
                  className="btn btn-outline btn-sm min-h-11 w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Clear Checked ({checked.length})
                </button>
              </div>
            </div>
          </section>

          {/* Checklist */}
          {visibleIngredients.length === 0 ? (
            <div className="rounded-xl border border-base-300 bg-base-100 p-8 text-center text-sm text-base-content/75">
              ไม่พบรายการที่ตรงกับเงื่อนไขการค้นหาหรือการกรองในขณะนี้
            </div>
          ) : (
            <ul className="space-y-2.5" aria-label="รายการวัตถุดิบที่ต้องซื้อ">
              {visibleIngredients.map((item) => (
                <IngredientRow
                  key={item.key}
                  item={item}
                  isChecked={checkedSet.has(item.key)}
                  onToggle={toggleItem}
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </main>
  )
}

export default ExtendedPage
