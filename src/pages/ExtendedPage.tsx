import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ErrorState } from '../components/ErrorState'
import ThemeSwitcher from '../components/ThemeSwitcher'
import { useShoppingList } from '../hooks/useShoppingList'
import { useCollectionStore } from '../store/useCollectionStore'
import { useShoppingStore } from '../store/useShoppingStore'
import type { AggregatedIngredient } from '../types/shopping'
import { formatShoppingListText } from '../utils/mealIngredients'

type SortOrder = 'recipes' | 'name'

interface ExtendedPageProps {
  /**
   * ระบุ IDs เองได้สำหรับการทดสอบ (ค่าเริ่มต้นอ่านจาก useCollectionStore ของสมาชิก B)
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
 * อ่านเฉพาะ ID เมนูจาก useCollectionStore ของสมาชิก B แล้วดึงข้อมูลด้วย TanStack Query (useQueries)
 * และเก็บสถานะการติ๊กซื้อแล้วใน Zustand (useShoppingStore)
 */
export function ExtendedPage({ collectionIds }: ExtendedPageProps) {
  const storeIds = useCollectionStore((state) => state.ids)
  const activeIds = collectionIds ?? storeIds

  const [searchTerm, setSearchTerm] = useState('')
  const [hideChecked, setHideChecked] = useState(false)
  const [sortOrder, setSortOrder] = useState<SortOrder>('recipes')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')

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
    missingIds,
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
    <div className="mx-auto w-full max-w-5xl space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-4 rounded-2xl border border-base-300 bg-base-200/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="space-y-1.5">
          <span className="badge badge-primary badge-outline">
            Extended Feature
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl">
            Shopping List Generator
          </h1>
          <p className="text-sm text-base-content/80 sm:text-base">
            รวมส่วนผสมจากสูตรอาหารในรายการโปรดอัตโนมัติ นับจำนวนสูตรที่ใช้ร่วมกัน และติ๊กซื้อแล้วได้ทันที
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-start sm:self-center">
          <ThemeSwitcher />
        </div>
      </header>

      {/* Empty State */}
      {uniqueIds.length === 0 && (
        <section className="card border border-dashed border-base-300 bg-base-100 p-8 text-center sm:p-12">
          <div className="mx-auto max-w-md space-y-4">
            <p className="text-4xl" aria-hidden="true">
              🛒
            </p>
            <h2 className="text-xl font-bold text-base-content">
              ยังไม่มีเมนูในรายการโปรดสำหรับสร้าง Shopping List
            </h2>
            <p className="text-sm text-base-content/80">
              กดหัวใจ (Save) ที่สูตรอาหารที่สนใจในหน้ารายการอาหารก่อน แล้วระบบจะรวบรวมวัตถุดิบทั้งหมดให้อัตโนมัติที่นี่
            </p>
            <div className="flex flex-col justify-center gap-2 pt-2 sm:flex-row">
              <Link
                to="/"
                className="btn btn-primary min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                ไปเลือกเมนูอาหาร
              </Link>
              <Link
                to="/collection"
                className="btn btn-outline min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                ดูรายการโปรด
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Loading State */}
      {uniqueIds.length > 0 && isLoading && <ShoppingListSkeleton />}

      {/* Full Error State */}
      {uniqueIds.length > 0 && !isLoading && isError && (
        <ErrorState
          message={errorMessage ?? 'ไม่สามารถโหลดข้อมูลวัตถุดิบจาก TheMealDB ได้'}
          onRetry={() => void retryAll()}
        />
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

          {/* Missing Meals Banner */}
          {missingIds.length > 0 && (
            <div role="status" className="alert alert-info">
              <span className="text-sm">
                ไม่พบข้อมูลเมนูรหัส {missingIds.join(', ')} ในระบบ TheMealDB
              </span>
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
                  <Link
                    key={meal.id}
                    to={`/item/${meal.id}`}
                    className="flex min-h-11 items-center gap-2 rounded-full border border-base-300 bg-base-100 py-1 pr-3 pl-1.5 text-xs transition-colors hover:border-primary sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
                  </Link>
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
            <div className="rounded-xl border border-base-300 bg-base-100 p-8 text-center text-sm text-base-content/80">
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
    </div>
  )
}

export default ExtendedPage
