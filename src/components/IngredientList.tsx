import type { IngredientItem } from '../types/meal'

interface IngredientListProps {
  items: IngredientItem[]
}

export default function IngredientList({ items }: IngredientListProps) {
  if (items.length === 0) {
    return <p className="text-base-content/60">ไม่มีข้อมูลส่วนผสม</p>
  }

  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.ingredient}
          className="flex items-center justify-between rounded-lg bg-base-200 px-3 py-2"
        >
          <span className="font-medium">{item.ingredient}</span>
          <span className="text-sm text-base-content/70">{item.measure}</span>
        </li>
      ))}
    </ul>
  )
}
