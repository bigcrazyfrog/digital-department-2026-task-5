import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()
    if (!query) {
      setError('Введите название товара')
      return
    }

    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }
  return (
    <form onSubmit={handleSubmit} className="mt-8 max-w-2xl" noValidate>
      <label htmlFor="search" className="mb-2 block text-sm font-medium text-slate-700">Название товара</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input id="search" value={value} onChange={(event) => setValue(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? 'search-error' : undefined} placeholder="Например, essence" className="min-w-0 flex-1 rounded-md border border-slate-500 bg-white px-4 py-3 outline-none focus:border-sky-700 focus:ring-2 focus:ring-sky-100" />
        <button type="submit" className="rounded-md bg-sky-700 px-7 py-3 font-semibold text-white hover:bg-sky-800">Найти</button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </form>
  )
}
