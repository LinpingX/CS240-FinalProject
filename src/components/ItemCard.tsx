import { Link } from "react-router";
import type { MealSummary } from "../types/meal";
import { useCollectionStore } from "../store/useCollectionStore";

interface ItemCardProps {
  meal: MealSummary & {
    strCategory?: string;
    strArea?: string;
  };
}

export function ItemCard({ meal }: ItemCardProps) {
  const isFavorite = useCollectionStore((state) => state.has(meal.idMeal));
  const toggleFavorite = useCollectionStore((state) => state.toggle);

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow border border-base-200 overflow-hidden">
        <figure className="relative h-48 overflow-hidden">
            <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                loading="lazy"
            />
            <button
                type="button"
                onClick={() => toggleFavorite(meal.idMeal)}
                aria-label={isFavorite ? "ลบออกจากรายการโปรด" : "เพิ่มในรายการโปรด"}
                className={`btn btn-circle btn-sm absolute top-3 right-3 shadow ${
                    isFavorite ? "btn-error text-white" : "btn-ghost bg-base-100/80"
                }`}
            >
                {isFavorite ? "♥" : "♡"}
            </button>
        </figure>

        <div className="card-body p-4">
            <h2 className="card-title text-base line-clamp-1" title={meal.strMeal}>
                {meal.strMeal}
            </h2>

            {(meal.strCategory || meal.strArea) && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                    {meal.strCategory && (
                        <span className="badge badge-primary badge-outline badge-sm">
                            {meal.strCategory}
                        </span>
                    )}
                    {meal.strArea && (
                        <span className="badge badge-ghost badge-sm">{meal.strArea}</span>
                    )}
                </div>
            )}

            <div className="card-actions justify-end mt-3">
                <Link
                    to={`/item/${meal.idMeal}`}
                    className="btn btn-primary btn-sm w-full"
                >
                    ดูวิธีทำ
                </Link>
            </div>
        </div>
    </div>
  );
}
 