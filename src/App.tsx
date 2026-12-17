import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
import type { Product } from './types'
import type { ProductsResponse } from './types'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30')
        if (!response.ok) throw new Error('Request failed')
        const data: ProductsResponse = await response.json()
        if (active) setProducts(data.products)
      } catch {
        if (active) setError(true)
      } finally {
        if (active) setLoading(false)
      }
    }
    void loadProducts()
    return () => {
      active = false
    }
  }, [])

  function toggleFavorite(id: number) {
    setFavoriteIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id)
      }
      return [...current, id]
    })
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navigation favoriteCount={favoriteIds.length} />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <Routes>
          <Route path="/" element={<CatalogPage products={products} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} loading={loading} error={error} />} />
          <Route path="/favorites" element={<FavoritesPage products={products.filter((product) => favoriteIds.includes(product.id))} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} loading={loading} error={error} />} />
          <Route path="/products/:id" element={<ProductPage products={products} loading={loading} error={error} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
