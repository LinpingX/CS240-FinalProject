import { Link, useNavigate, useParams } from 'react-router'
import { useMealDetail } from '../hooks/useMealDetail'
import FavoriteButton from '../components/FavoriteButton'
import IngredientList from '../components/IngredientList'
import { ErrorState } from '../components/ErrorState'
import { getIngredients } from '../types/meal'

function DetailSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2" aria-busy="true">
      <div className="skeleton aspect-square w-full" />
      <div className="flex flex-col gap-4">
        <div className="skeleton h-8 w-3/4" />
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-32 w-full" />
        <div className="skeleton h-32 w-full" />
      </div>
    </div>
  )
}

export default function DetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: meal, isLoading, isError, refetch } = useMealDetail(id)

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <button
        type="button"
        className="btn btn-ghost min-h-11 px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        onClick={() => navigate(-1)}
      >
        ← ย้อนกลับ
      </button>

      {isLoading && <DetailSkeleton />}

      {isError && <ErrorState onRetry={() => refetch()} />}

      {!isLoading && !isError && !meal && (
        <div className="py-16 text-center">
          <h2 className="mb-2 text-2xl font-bold">ไม่พบเมนู</h2>
          <p className="mb-4 text-base-content/80">ไม่พบเมนูที่มีรหัส {id}</p>
          <Link to="/" className="btn btn-primary min-h-11">
            กลับไปหน้ารายการ
          </Link>
        </div>
      )}

      {meal && (
        <article className="grid gap-6 md:grid-cols-2">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full rounded-2xl object-cover"
          />

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h1 className="min-w-0 flex-1 text-2xl font-bold break-words sm:text-3xl">
                {meal.strMeal}
              </h1>
              <FavoriteButton id={meal.idMeal} />
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="badge badge-primary">{meal.strCategory}</span>
              <span className="badge badge-outline">{meal.strArea}</span>
            </div>

            {meal.strYoutube && (
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="link link-primary inline-flex min-h-11 w-fit items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                ดูวิดีโอวิธีทำบน YouTube ↗
              </a>
            )}
          </div>

          <section className="md:col-span-2">
            <h2 className="mb-3 text-xl font-semibold">ส่วนผสม</h2>
            <IngredientList items={getIngredients(meal)} />
          </section>

          <section className="md:col-span-2">
            <h2 className="mb-3 text-xl font-semibold">วิธีทำ</h2>
            <p className="whitespace-pre-line leading-relaxed">
              {meal.strInstructions}
            </p>
          </section>
        </article>
      )}
    </div>
  )
}
