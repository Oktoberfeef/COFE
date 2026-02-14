'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-amber-950 text-white border-t-4 border-amber-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-3xl">🦣</span> StarTusk
            </h3>
            <p className="text-amber-100 text-sm">
              Кофейня "Эпохи льда" с подлинным духом древних времён
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-yellow-300">Ссылки</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-amber-100 hover:text-yellow-300 transition-colors">
                Главная
              </Link>
              <Link href="/menu" className="text-amber-100 hover:text-yellow-300 transition-colors">
                Меню
              </Link>
              <Link href="/about" className="text-amber-100 hover:text-yellow-300 transition-colors">
                О нас
              </Link>
              <Link href="/location" className="text-amber-100 hover:text-yellow-300 transition-colors">
                Контакты
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-yellow-300">Контактная информация</h4>
            <div className="text-amber-100 text-sm space-y-2">
              <p>📍 Ул. Ледяная, 13</p>
              <p>📞 +7 (999) 123-45-67</p>
              <p>✉️ info@startusk.ru</p>
              <p>⏰ Пн-Вс: 07:00 - 22:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-800 pt-6 text-center text-amber-100 text-sm">
          <p>&copy; 2026 StarTusk. Все права защищены. 🦣</p>
          <p className="mt-2 text-xs text-amber-200">"Клиент не мамонт - не вымрет!"</p>
        </div>
      </div>
    </footer>
  );
}
