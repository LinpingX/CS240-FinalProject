import { useQuery } from '@tanstack/react-query'
import { fetchMealById } from '../api/mealApi'

export const useMealDetail = (id: string | undefined) =>
  useQuery({
    queryKey: ['meal', id],
    queryFn: () => fetchMealById(id as string),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 10,
  })
