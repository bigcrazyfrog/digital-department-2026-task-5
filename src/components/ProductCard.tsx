import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps { product: Product; isFavorite: boolean; onToggleFavorite: (id: number) => void }

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col rounded-lg border border-slate-300 bg-slate-50 p-6">
      <p className="break-words text-xs font-semibold uppercase tracking-wider text-sky-800">{product.category}</p>
      <h2 className="mt-3 break-words text-lg font-semibold leading-snug"><Link className="hover:text-sky-800 hover:underline" to={`/products/${product.id}`}>{product.title}</Link></h2>
      <p className="mt-4 text-xl font-bold">{product.price}</p>
      <button type="button" aria-pressed={isFavorite} onClick={() => onToggleFavorite(product.id)} className={isFavorite ? 'mt-6 rounded-md border border-slate-900 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800' : 'mt-6 rounded-md border border-sky-700 bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-800'}>{isFavorite ? 'Убрать из избранного' : 'В избранное'}</button>
    </article>
  )
}
