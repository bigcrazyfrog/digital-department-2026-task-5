import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return <><p className="text-sm font-bold text-sky-800">404</p><h1 className="mt-3 text-3xl font-bold">Маршрут не найден</h1><p className="mt-3 text-slate-600">Такой страницы нет.</p><Link to="/" className="mt-6 inline-block font-semibold text-sky-800 hover:underline">← В каталог</Link></>
}
