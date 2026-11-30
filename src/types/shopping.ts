export interface IngredientMeasureEntry {
  mealId: string
  mealName: string
  measure: string
}

export interface AggregatedIngredient {
  key: string
  name: string
  recipeCount: number
  mealIds: string[]
  mealNames: string[]
  measures: IngredientMeasureEntry[]
}

export interface MealSummaryInfo {
  id: string
  name: string
  category: string
  area: string
  thumbUrl: string
}
