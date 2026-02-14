'use client';

import { dishes } from '@/lib/dishes';
import DishCard from '@/app/components/DishCard';

export default function MenuPage() {
  const coffees = dishes.filter(d => d.category === 'coffee');
  const foods = dishes.filter(d => d.category === 'food');
  const desserts = dishes.filter(d => d.category === 'dessert');

  return (
    <div className="bg-gradient-to-b from-amber-50 to-yellow-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-amber-950 mb-4">
            🦣 Меню StarTusk 🦣
          </h1>
          <p className="text-xl text-amber-800 mb-2">
            Вкусы эпохи льда в каждом блюде
          </p>
          <div className="h-1 w-32 bg-amber-950 mx-auto mt-4"></div>
        </div>

        {/* Coffee Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-amber-950 mb-8 flex items-center gap-3">
            ☕ Кофейные напитки
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coffees.map(dish => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </section>

        {/* Food Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-amber-950 mb-8 flex items-center gap-3">
            🥐 Закуски и булочки
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {foods.map(dish => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </section>

        {/* Dessert Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-amber-950 mb-8 flex items-center gap-3">
            🍰 Сладкое
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {desserts.map(dish => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </section>

        {/* Info Block */}
        <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-amber-950 text-center mt-12">
          <h3 className="text-2xl font-bold text-amber-950 mb-4">🦣 Внимание! 🦣</h3>
          <p className="text-amber-800 text-lg mb-4">
            Все блюда готовятся на заказ в нашей подземной пещере-кухне, 
            которая поддерживается на температуре ледниковой эпохи!
          </p>
          <p className="text-amber-700 font-semibold">
            Время приготовления: 5-10 минут
          </p>
        </div>
      </div>
    </div>
  );
}
