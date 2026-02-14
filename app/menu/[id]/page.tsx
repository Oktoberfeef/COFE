'use client';

import Link from 'next/link';
import { dishes } from '@/lib/dishes';
import { notFound } from 'next/navigation';

export default function DishPage({ params }: { params: { id: string } }) {
  const dish = dishes.find(d => d.id === params.id);

  if (!dish) {
    notFound();
  }

  const categoryEmoji = {
    coffee: '☕',
    food: '🥐',
    dessert: '🍰',
  };

  return (
    <div className="bg-gradient-to-b from-amber-50 to-yellow-100 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 bg-amber-950 text-white px-6 py-2 rounded-lg hover:bg-amber-900 transition-colors mb-8 font-semibold shadow-lg"
        >
          ← Назад в меню
        </Link>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden border-8 border-amber-950">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div className="flex items-center justify-center bg-gradient-to-br from-amber-100 to-yellow-100 rounded-lg p-12 h-80 md:h-auto">
              <div className="text-9xl">{categoryEmoji[dish.category]}</div>
            </div>

            {/* Info Section */}
            <div className="flex flex-col justify-center">
              <div className="mb-4">
                <p className="text-amber-700 text-sm font-semibold uppercase tracking-widest mb-2">
                  {dish.category === 'coffee' && 'Кофейный напиток'}
                  {dish.category === 'food' && 'Закуска'}
                  {dish.category === 'dessert' && 'Сладкое'}
                </p>
                <h1 className="text-5xl font-bold text-amber-950 mb-4">
                  {dish.name}
                </h1>
              </div>

              <p className="text-xl text-amber-800 mb-6 leading-relaxed">
                {dish.fullDescription}
              </p>

              <div className="bg-amber-50 border-4 border-yellow-300 rounded-lg p-6 mb-8">
                <p className="text-amber-700 font-semibold mb-2">Краткое описание:</p>
                <p className="text-amber-800">{dish.description}</p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-amber-700 text-sm font-semibold uppercase">Цена</p>
                  <p className="text-5xl font-bold text-yellow-600">{dish.price} ₽</p>
                </div>
                <button className="bg-amber-950 text-white px-8 py-4 rounded-lg text-xl font-bold hover:bg-amber-900 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform">
                  🛒 Добавить
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-lg p-6 border-4 border-amber-200 shadow-lg">
            <h3 className="text-2xl font-bold text-amber-950 mb-3">🔥 О приготовлении</h3>
            <p className="text-amber-800">
              Каждое блюдо готовится с любовью истинных мастеров ледниковой эпохи. 
              Мы используем только натуральные ингредиенты и древние рецепты.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 border-4 border-amber-200 shadow-lg">
            <h3 className="text-2xl font-bold text-amber-950 mb-3">⏱️ Время</h3>
            <p className="text-amber-800">
              Время приготовления: <strong>5-10 минут</strong><br/>
              Едим здесь или берём с собой в охоту!
            </p>
          </div>
        </div>

        {/* Back to Menu Large Button */}
        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-block bg-gradient-to-r from-amber-950 to-amber-900 text-white px-12 py-4 rounded-lg hover:from-amber-900 hover:to-amber-800 transition-all font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
          >
            ← Вернуться в полное меню
          </Link>
        </div>
      </div>
    </div>
  );
}
