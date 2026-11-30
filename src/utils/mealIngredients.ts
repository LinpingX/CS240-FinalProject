import type {
  AggregatedIngredient,
  MealDetailRecord,
  MealIngredientField,
  MealIngredientIndex,
  MealLookupResponse,
  MealMeasureField,
} from '../types/shopping'

const INGREDIENT_INDICES: readonly MealIngredientIndex[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
]

const THEMEALDB_LOOKUP_URL = 'https://www.themealdb.com/api/json/v1/1/lookup.php'

export async function fetchMealDetailById(
  id: string,
  signal?: AbortSignal,
): Promise<MealDetailRecord> {
  const response = await fetch(
    `${THEMEALDB_LOOKUP_URL}?i=${encodeURIComponent(id)}`,
    { signal },
  )

  if (!response.ok) {
    throw new Error(`ไม่สามารถดึงข้อมูลเมนูรหัส ${id} ได้ (HTTP ${response.status})`)
  }

  const data = (await response.json()) as MealLookupResponse
  const meal = data.meals?.[0]

  if (!meal) {
    throw new Error(`ไม่พบข้อมูลสูตรอาหารรหัส ${id} ในระบบ TheMealDB`)
  }

  return meal
}

function normalizeIngredientKey(rawName: string): string {
  return rawName.trim().toLowerCase().replace(/\s+/g, ' ')
}

export function aggregateMealIngredients(
  meals: readonly MealDetailRecord[],
): AggregatedIngredient[] {
  const map = new Map<string, AggregatedIngredient>()

  for (const meal of meals) {
    for (const index of INGREDIENT_INDICES) {
      const ingredientKey: MealIngredientField = `strIngredient${index}`
      const measureKey: MealMeasureField = `strMeasure${index}`

      const rawIngredient = meal[ingredientKey]?.trim() ?? ''
      if (!rawIngredient) continue

      const rawMeasure = meal[measureKey]?.trim() ?? ''
      const normalizedKey = normalizeIngredientKey(rawIngredient)
      const existing = map.get(normalizedKey)

      if (!existing) {
        map.set(normalizedKey, {
          key: normalizedKey,
          name: rawIngredient,
          recipeCount: 1,
          mealIds: [meal.idMeal],
          mealNames: [meal.strMeal],
          measures: [
            {
              mealId: meal.idMeal,
              mealName: meal.strMeal,
              measure: rawMeasure || 'ตามชอบ',
            },
          ],
        })
        continue
      }

      const alreadyCountedMeal = existing.mealIds.includes(meal.idMeal)
      if (!alreadyCountedMeal) {
        existing.recipeCount += 1
        existing.mealIds.push(meal.idMeal)
        existing.mealNames.push(meal.strMeal)
      }

      existing.measures.push({
        mealId: meal.idMeal,
        mealName: meal.strMeal,
        measure: rawMeasure || 'ตามชอบ',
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
