'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 to-yellow-100">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-9xl mb-6 animate-bounce">🦣</div>
        <h1 className="text-6xl font-bold text-amber-950 mb-4">StarTusk</h1>
        <p className="text-3xl text-amber-900 font-serif italic mb-8">
          "Клиент не мамонт - не вымрет!"
        </p>

        {/* Promo Block */}
        <div className="bg-white rounded-lg shadow-2xl p-12 mb-8 border-8 border-amber-950 max-w-2xl mx-auto">
          <div className="text-7xl mb-4">☕</div>
          <h2 className="text-4xl font-bold text-amber-950 mb-4">
            Добро пожаловать в StarTusk!
          </h2>
          <p className="text-xl text-amber-800 mb-6">
            Уникальная кофейня в стилистике древних времён. Здесь каждая чашка кофе 
            - это путешествие в мир ледниковой эпохи.
          </p>
          <p className="text-lg text-amber-700 mb-8">
            Мы готовим только лучший кофе и настоящие деликатесы для истинных охотников.
          </p>
          <Link
            href="/menu"
            className="inline-block bg-amber-950 text-white font-bold text-xl px-12 py-4 rounded-lg hover:bg-amber-900 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform duration-300"
          >
            Начните приключение → Наше Меню
          </Link>
        </div>

        {/* Features Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-lg p-8 shadow-lg border-4 border-yellow-300">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-amber-950 mb-2">Лучший кофе</h3>
            <p className="text-amber-800">
              Только зёрна премиального качества из разных уголков мира
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg border-4 border-yellow-300">
            <div className="text-5xl mb-4">🥐</div>
            <h3 className="text-2xl font-bold text-amber-950 mb-2">Свежая выпечка</h3>
            <p className="text-amber-800">
              Круассаны, печенье и булочки готовятся каждый день
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg border-4 border-yellow-300">
            <div className="text-5xl mb-4">🦣</div>
            <h3 className="text-2xl font-bold text-amber-950 mb-2">Уход мамонта</h3>
            <p className="text-amber-800">
              Часть прибыли идёт на защиту животных и природы
            </p>
          </div>
        </section>
      </section>

      {/* Call to Action */}
      <section className="bg-amber-950 text-white py-16 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold mb-4">Готовы попробовать?</h3>
          <p className="text-xl mb-8 text-amber-100">
            Посетите нашу кофейню или просмотрите полное меню
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/menu"
              className="bg-yellow-500 text-amber-950 font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              📋 Меню
            </Link>
            <Link
              href="/about"
              className="bg-yellow-500 text-amber-950 font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              📖 О нас
            </Link>
            <Link
              href="/location"
              className="bg-yellow-500 text-amber-950 font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              📍 Где найти
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
