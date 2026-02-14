'use client';

import Link from 'next/link';
import { Dish } from '@/lib/dishes';

export default function DishCard({ dish }: { dish: Dish }) {
  return (
    <Link href={`/menu/${dish.id}`}>
      <div className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-4 border-amber-200 hover:scale-105 cursor-pointer h-full">
        <div className="bg-gradient-to-br from-amber-100 to-yellow-100 h-40 flex items-center justify-center text-6xl">
          {dish.category === 'coffee' && '☕'}
          {dish.category === 'food' && '🥐'}
          {dish.category === 'dessert' && '🍰'}
        </div>

        <div className="p-4">
          <h3 className="text-xl font-bold text-amber-950 mb-2">{dish.name}</h3>
          <p className="text-amber-800 text-sm mb-3 line-clamp-2">{dish.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-yellow-600">{dish.price} ₽</span>
            <span className="bg-amber-950 text-white px-3 py-1 rounded-full text-sm font-semibold hover:bg-amber-900 transition-colors">
              Подробнее →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
