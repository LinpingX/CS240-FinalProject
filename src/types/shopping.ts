export type MealIngredientIndex =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20

export type MealIngredientField = `strIngredient${MealIngredientIndex}`
export type MealMeasureField = `strMeasure${MealIngredientIndex}`

export type MealIngredientFields = {
  [K in MealIngredientField]?: string | null
}

export type MealMeasureFields = {
  [K in MealMeasureField]?: string | null
}

export interface MealDetailRecord extends MealIngredientFields, MealMeasureFields {
  idMeal: string
  strMeal: string
  strCategory: string | null
  strArea: string | null
  strMealThumb: string | null
}

export interface MealLookupResponse {
  meals: MealDetailRecord[] | null
}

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
  category: string | null
  area: string | null
  thumbUrl: string | null
}
