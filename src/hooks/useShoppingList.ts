import { useMemo } from 'react'
import { useQueries } from '@tanstack/react-query'
import { fetchMealById } from '../api/mealApi'
import type { MealDetail } from '../types/meal'
import type { AggregatedIngredient, MealSummaryInfo } from '../types/shopping'
import { aggregateMealIngredients } from '../utils/mealIngredients'

const MEAL_STALE_TIME_MS = 1000 * 60 * 10
const MEAL_GC_TIME_MS = 1000 * 60 * 30

export interface UseShoppingListResult {
  uniqueIds: string[]
  meals: MealSummaryInfo[]
  ingredients: AggregatedIngredient[]
  isLoading: boolean
  isFetching: boolean
  isError: boolean
  failedIds: string[]
  missingIds: string[]
  errorMessage: string | null
  retryAll: () => Promise<void>
}

/**
 * Custom hook ของสมาชิก C สำหรับดึงรายละเอียดเมนูตาม IDs ด้วย TanStack Query (useQueries)
 * ใช้ queryKey ['meal', id] และ fetchMealById จาก api/mealApi.ts เพื่อแชร์ Cache กับ DetailPage / CollectionPage
 */
export function useShoppingList(ids: readonly string[]): UseShoppingListResult {
  const uniqueIds = useMemo(
    () => Array.from(new Set(ids.map((id) => id.trim()).filter(Boolean))),
    [ids],
  )

  const queries = useQueries({
    queries: uniqueIds.map((id) => ({
      queryKey: ['meal', id] as const,
      queryFn: () => fetchMealById(id),
      staleTime: MEAL_STALE_TIME_MS,
      gcTime: MEAL_GC_TIME_MS,
      retry: 1,
    })),
  })

  const loadedMeals = useMemo<MealDetail[]>(() => {
    const list: MealDetail[] = []
    for (const query of queries) {
      if (query.data) {
        list.push(query.data)
      }
    }
    return list
  }, [queries])

  const meals = useMemo<MealSummaryInfo[]>(
    () =>
      loadedMeals.map((meal) => ({
        id: meal.idMeal,
        name: meal.strMeal,
        category: meal.strCategory,
        area: meal.strArea,
        thumbUrl: meal.strMealThumb,
      })),
    [loadedMeals],
  )

  const ingredients = useMemo<AggregatedIngredient[]>(
    () => aggregateMealIngredients(loadedMeals),
    [loadedMeals],
  )

  const failedIds = useMemo<string[]>(() => {
    const failed: string[] = []
    queries.forEach((query, index) => {
      if (query.isError) {
        const id = uniqueIds[index]
        if (id) failed.push(id)
      }
    })
    return failed
  }, [queries, uniqueIds])

  const missingIds = useMemo<string[]>(() => {
    const missing: string[] = []
    queries.forEach((query, index) => {
      if (query.isSuccess && query.data === null) {
        const id = uniqueIds[index]
        if (id) missing.push(id)
      }
    })
    return missing
  }, [queries, uniqueIds])

  const firstError = queries.find((q) => q.isError)?.error
  const errorMessage =
    firstError instanceof Error
      ? firstError.message
      : failedIds.length > 0
        ? 'เกิดข้อผิดพลาดในการโหลดข้อมูลสูตรอาหาร'
        : null

  const isLoading =
    uniqueIds.length > 0 && queries.some((query) => query.isPending)
  const isFetching = queries.some((query) => query.isFetching)
  const isError = uniqueIds.length > 0 && failedIds.length === uniqueIds.length

  const retryAll = async (): Promise<void> => {
    await Promise.all(
      queries
        .filter((query) => query.isError || !query.data)
        .map((query) => query.refetch()),
    )
  }

  return {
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
  }
}
