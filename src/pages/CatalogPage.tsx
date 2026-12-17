import { useState } from 'react'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface CatalogPageProps { products: Product[]; favoriteIds: number[]; onToggleFavorite: (id: number) => void; loading: boolean; error: boolean }

export default function CatalogPage({ products, favoriteIds, onToggleFavorite, loading, error }: CatalogPageProps) {
  const [query, setQuery] = useState('')
  const filtered = products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))
  return <>
    <p className="text-xs font-bold uppercase tracking-widest text-sky-800">Подборка товаров</p>
    <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Каталог товаров</h1>
    <p className="mt-3 text-slate-600">Найдите нужное и сохраните понравившиеся товары.</p>
    <SearchForm onSearch={setQuery} />
    <section aria-label="Список товаров" className="mt-10">
      <RequestState loading={loading} error={error} />
      {!loading && !error && (filtered.length ? <ProductList products={filtered} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} /> : <p className="py-10 text-slate-600">Ничего не найдено</p>)}
    </section>
  </>
}
