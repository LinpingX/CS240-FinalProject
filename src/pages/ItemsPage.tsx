import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  fetchCategories,
  fetchInitialMeals,
  filterMealsByCategory,
  searchMealsByName,
} from "../api/mealApi";
import { ItemCard } from "../components/ItemCard";
import { SkeletonCard } from "../components/SkeletonCard";
import { ErrorState } from "../components/ErrorState";

const ITEMS_PER_PAGE = 8;

export function ItemsPage() {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // ดึงรายชื่อหมวดหมู่ทั้งหมด
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: 1000 * 60 * 10,
  });

  // ดึงรายการอาหารตามเงื่อนไข 
  const {
    data: meals = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["meals", searchQuery, selectedCategory],
    queryFn: () => {
      if (searchQuery.trim() !== "") {
        return searchMealsByName(searchQuery.trim());
      }
      if (selectedCategory !== "All") {
        return filterMealsByCategory(selectedCategory);
      }
      return fetchInitialMeals();
    },
    staleTime: 1000 * 60 * 5,
  });

  // คำนวณการแบ่งหน้า (Pagination)

  const totalPages = Math.max(1, Math.ceil(meals.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const currentMeals = meals.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedCategory("All");
    setSearchQuery(searchInput);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSearchInput("");
    setSearchQuery("");
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
        {/* ส่วนหัวและช่องค้นหา */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-base-200 p-6 rounded-2xl">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold">Kitchen Compass</h1>
                <p className="text-sm opacity-75 mt-1">
                    สำรวจสูตรอาหารทั่วโลก ({meals.length} เมนู)
                </p>
            </div>

            <form onSubmit={handleSearchSubmit} className="join w-full md:w-auto">
                <label htmlFor="meal-search-input" className="sr-only">
                    ค้นหาชื่อเมนูอาหาร
                </label>
                <input
                    id="meal-search-input"
                    type="search"
                    placeholder="ค้นหาชื่อเมนู เช่น Chicken, Pasta..."
                    className="input input-bordered join-item min-h-11 min-w-0 flex-1 md:w-64"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />
                <button
                    type="submit"
                    className="btn btn-primary join-item min-h-11 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    ค้นหา
                </button>
            </form>
        </div>

        {/* ตัวกรองหมวดหมู่ (Filter) */}
        <div
            role="region"
            aria-label="ตัวกรองหมวดหมู่อาหาร"
            className="flex gap-2 overflow-x-auto pb-2"
        >
            <button
                type="button"
                onClick={() => handleCategoryChange("All")}
                className={`btn btn-sm min-h-11 shrink-0 rounded-full px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    selectedCategory === "All" && !searchQuery
                    ? "btn-primary"
                    : "btn-ghost bg-base-200"
                }`}
            >
                ทั้งหมด (20+)
            </button>
            {categories.map((cat) => (
                <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`btn btn-sm min-h-11 shrink-0 rounded-full px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        selectedCategory === cat ? "btn-primary" : "btn-ghost bg-base-200"
                    }`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* แสดงสถานะ Loading / Error / รายการอาหาร */}
        {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: ITEMS_PER_PAGE }).map((_, idx) => (
                    <SkeletonCard key={idx} />
                ))}
            </div>
        ) : isError ? (
            <ErrorState onRetry={() => refetch()} />
        ) : currentMeals.length === 0 ? (
            <div className="text-center py-16 bg-base-200 rounded-2xl">
                <p className="text-lg font-medium">ไม่พบเมนูอาหารที่ค้นหา</p>
                <button
                    type="button"
                    onClick={() => handleCategoryChange("All")}
                    className="btn btn-primary min-h-11 mt-4"
                >
                    กลับไปดูเมนูทั้งหมด
                </button>
            </div>
        ) : (
            <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {currentMeals.map((meal) => (
                        <ItemCard key={meal.idMeal} meal={meal} />
                    ))}
                </div>

                {/* ปุ่มเปลี่ยนหน้า (Pagination) */}
                {totalPages > 1 && (
                    <div className="flex justify-center pt-4">
                        <div className="join">
                            <button
                                type="button"
                                className="join-item btn btn-sm min-h-11 px-3"
                                disabled={safePage === 1}
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            >
                                « ก่อนหน้า
                            </button>
                            <button
                                type="button"
                                className="join-item btn btn-sm min-h-11 px-3 btn-active pointer-events-none"
                            >
                                หน้า {safePage} / {totalPages}
                            </button>
                            <button
                                type="button"
                                className="join-item btn btn-sm min-h-11 px-3"
                                disabled={safePage === totalPages}
                                onClick={() =>
                                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                                }
                            >
                                ถัดไป »
                            </button>
                        </div>
                    </div>
                )}
            </>
        )}
    </div>
  );
}
 