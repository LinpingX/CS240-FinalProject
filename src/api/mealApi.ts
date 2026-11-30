import type { CategoryItem, MealDetail, MealSummary } from "../types/meal";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

interface MealListResponse<T> {
  meals: T[] | null;
}

export async function fetchInitialMeals(): Promise<MealDetail[]> {
  const [resC, resB] = await Promise.all([
    fetch(`${BASE_URL}/search.php?f=c`),
    fetch(`${BASE_URL}/search.php?f=b`),
  ]);

  if (!resC.ok || !resB.ok) {
    throw new Error("ไม่สามารถโหลดรายการอาหารได้");
  }

  const dataC: MealListResponse<MealDetail> = await resC.json();
  const dataB: MealListResponse<MealDetail> = await resB.json();

  return [...(dataC.meals ?? []), ...(dataB.meals ?? [])];
}

// 2. ค้นหาชื่ออาหาร

export async function searchMealsByName(query: string): Promise<MealDetail[]> {
  const res = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
  if (!res.ok) {
    throw new Error("ค้นหาอาหารไม่สำเร็จ");
  }
  const data: MealListResponse<MealDetail> = await res.json();
  return data.meals ?? [];
}

// 3. กรองอาหารตามหมวดหมู่คืนค่า id, ชื่อ, รูป

export async function filterMealsByCategory(category: string): Promise<MealSummary[]> {
  const res = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
  if (!res.ok) {
    throw new Error("กรองหมวดหมู่อาหารไม่สำเร็จ");
  }
  const data: MealListResponse<MealSummary> = await res.json();
  return data.meals ?? [];
}

// 4. ดึงรายชื่อหมวดหมู่ทั้งหมดFilter

export async function fetchCategories(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/list.php?c=list`);
  if (!res.ok) {
    throw new Error("โหลดหมวดหมู่ไม่สำเร็จ");
  }
  const data: MealListResponse<CategoryItem> = await res.json();
  return (data.meals ?? []).map((item) => item.strCategory);
}

// 5. ดึงรายละเอียดอาหารรายตัวด้วย ID  Detail Page / Collection Page

export async function fetchMealById(id: string): Promise<MealDetail | null> {
  const res = await fetch(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`);
  if (!res.ok) {
    throw new Error("โหลดรายละเอียดอาหารไม่สำเร็จ");
  }
  const data: MealListResponse<MealDetail> = await res.json();
  return data.meals?.[0] ?? null;
}
 