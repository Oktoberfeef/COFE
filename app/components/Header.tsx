'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-amber-950 text-white sticky top-0 z-50 shadow-lg border-b-4 border-amber-900">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-4xl">🦣</span>
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold tracking-wide">StarTusk</h1>
            <p className="text-xs text-amber-100">Клиент не мамонт - не вымрет!</p>
          </div>
        </Link>

        <div className="flex gap-6 text-lg font-semibold">
          <Link
            href="/"
            className="hover:text-yellow-300 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-full"
          >
            Главная
          </Link>
          <Link
            href="/menu"
            className="hover:text-yellow-300 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-full"
          >
            Меню
          </Link>
          <Link
            href="/about"
            className="hover:text-yellow-300 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-full"
          >
            О нас
          </Link>
          <Link
            href="/location"
            className="hover:text-yellow-300 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-full"
          >
            Контакты
          </Link>
        </div>
      </nav>
    </header>
  );
}
