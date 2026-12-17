import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface FavoritesPageProps { products: Product[]; favoriteIds: number[]; onToggleFavorite: (id: number) => void; loading: boolean; error: boolean }

export default function FavoritesPage({ products, favoriteIds, onToggleFavorite, loading, error }: FavoritesPageProps) {
  return <>
    <p className="text-xs font-bold uppercase tracking-widest text-sky-800">Ваша подборка</p>
    <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Избранное</h1>
    <div className="mt-10"><RequestState loading={loading} error={error} />
      {!loading && !error && (products.length ? <ProductList products={products} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} /> : <p className="text-slate-600">В избранном пока ничего нет</p>)}
    </div>
  </>
}
