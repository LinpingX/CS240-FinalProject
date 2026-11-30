import { getIngredients, type MealDetail } from '../types/meal'
import type { AggregatedIngredient } from '../types/shopping'

function normalizeIngredientKey(rawName: string): string {
  return rawName.trim().toLowerCase().replace(/\s+/g, ' ')
}

export function aggregateMealIngredients(
  meals: readonly MealDetail[],
): AggregatedIngredient[] {
  const map = new Map<string, AggregatedIngredient>()

  for (const meal of meals) {
    const items = getIngredients(meal)

    for (const { ingredient, measure } of items) {
      const normalizedKey = normalizeIngredientKey(ingredient)
      const existing = map.get(normalizedKey)

      if (!existing) {
        map.set(normalizedKey, {
          key: normalizedKey,
          name: ingredient,
          recipeCount: 1,
          mealIds: [meal.idMeal],
          mealNames: [meal.strMeal],
          measures: [
            {
              mealId: meal.idMeal,
              mealName: meal.strMeal,
              measure: measure || 'ตามชอบ',
            },
          ],
        })
        continue
      }

      if (!existing.mealIds.includes(meal.idMeal)) {
        existing.recipeCount += 1
        existing.mealIds.push(meal.idMeal)
        existing.mealNames.push(meal.strMeal)
      }

      existing.measures.push({
        mealId: meal.idMeal,
        mealName: meal.strMeal,
        measure: measure || 'ตามชอบ',
      })
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    if (b.recipeCount !== a.recipeCount) {
      return b.recipeCount - a.recipeCount
    }
    return a.name.localeCompare(b.name)
  })
}

export function formatShoppingListText(
  ingredients: readonly AggregatedIngredient[],
  checkedKeys: readonly string[],
): string {
  const checkedSet = new Set(checkedKeys)
  const pending = ingredients.filter((item) => !checkedSet.has(item.key))
  const completed = ingredients.filter((item) => checkedSet.has(item.key))

  const formatLine = (item: AggregatedIngredient, isDone: boolean): string => {
    const measureSummary = item.measures
      .map((entry) => entry.measure)
      .filter(Boolean)
      .join(' + ')
    const recipeNote = item.recipeCount > 1 ? ` (ใช้ ${item.recipeCount} สูตร)` : ''
    const checkbox = isDone ? '[x]' : '[ ]'
    return `${checkbox} ${item.name}${measureSummary ? ` — ${measureSummary}` : ''}${recipeNote}`
  }

  const lines: string[] = ['Kitchen Compass — รายการซื้อวัตถุดิบ', '']

  if (pending.length > 0) {
    lines.push(`ที่ต้องซื้อ (${pending.length}):`)
    lines.push(...pending.map((item) => formatLine(item, false)))
  }

  if (completed.length > 0) {
    if (pending.length > 0) lines.push('')
    lines.push(`ซื้อแล้ว (${completed.length}):`)
    lines.push(...completed.map((item) => formatLine(item, true)))
  }

  return lines.join('\n')
}
