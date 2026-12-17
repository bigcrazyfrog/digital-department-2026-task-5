import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface ProductPageProps { products: Product[]; loading: boolean; error: boolean }

export default function ProductPage({ products, loading, error }: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)
  return <>
    <Link to="/" className="text-sm font-semibold text-sky-800 hover:underline">← В каталог</Link>
    <RequestState loading={loading} error={error} />
    {!loading && !error && (product ? <article className="mt-8 max-w-2xl rounded-lg border border-slate-300 bg-white p-6 sm:p-8">
      <p className="break-words text-xs font-semibold uppercase tracking-wider text-sky-800">{product.category}</p>
      <h1 className="mt-3 break-words text-3xl font-bold">{product.title}</h1>
      <p className="mt-6 text-2xl font-bold">{product.price}</p>
    </article> : <h1 className="mt-8 text-2xl font-bold">Товар не найден</h1>)}
  </>
}
