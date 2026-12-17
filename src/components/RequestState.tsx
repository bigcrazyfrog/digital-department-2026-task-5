interface RequestStateProps { loading: boolean; error: boolean }

export default function RequestState({ loading, error }: RequestStateProps) {
  if (loading) return <p role="status" className="py-10 text-slate-600">Загрузка товаров…</p>
  if (error) return <p role="alert" className="py-10 text-red-700">Не удалось загрузить товары</p>
  return null
}
