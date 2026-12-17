import { NavLink } from 'react-router-dom'

interface NavigationProps { favoriteCount: number }

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-300 bg-white">
      <nav aria-label="Основная навигация" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <NavLink to="/" className="text-lg font-bold tracking-tight">КАТАЛОГ<span className="text-sky-700">.</span></NavLink>
        <div className="flex flex-wrap items-center gap-5 text-sm font-medium sm:gap-8">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'text-sky-800' : 'text-slate-600 hover:text-slate-900'}>Каталог</NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? 'text-sky-800' : 'text-slate-600 hover:text-slate-900'}>Избранное <span className="ml-1 rounded-full bg-slate-100 px-2 py-1 text-xs">{favoriteCount}</span></NavLink>
        </div>
      </nav>
    </header>
  )
}
