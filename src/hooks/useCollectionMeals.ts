import { useQueries } from '@tanstack/react-query'
import { fetchMealById } from '../api/mealApi'
import { useCollectionStore } from '../store/useCollectionStore'

export const useCollectionMeals = () => {
  const ids = useCollectionStore((s) => s.ids)

  const results = useQueries({
    queries: ids.map((id) => ({
      queryKey: ['meal', id],
      queryFn: () => fetchMealById(id),
      staleTime: 1000 * 60 * 10,
    })),
  })

  return ids.map((id, index) => ({ id, query: results[index] }))
}
