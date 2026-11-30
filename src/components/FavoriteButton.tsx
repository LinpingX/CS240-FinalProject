import { useCollectionStore } from '../store/useCollectionStore'

interface FavoriteButtonProps {
  id: string
}

export default function FavoriteButton({ id }: FavoriteButtonProps) {
  const isSaved = useCollectionStore((s) => s.ids.includes(id))
  const toggle = useCollectionStore((s) => s.toggle)

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      className={`btn min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isSaved ? 'btn-error' : 'btn-outline'}`}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(id)
      }}
    >
      {isSaved ? '♥ Saved' : '♡ Save'}
    </button>
  )
}
