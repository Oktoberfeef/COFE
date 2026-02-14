'use client';

import Link from 'next/link';

export default function LocationPage() {
  return (
    <div className="bg-gradient-to-b from-amber-50 to-yellow-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-amber-950 mb-4">
            📍 Где нас найти 📍
          </h1>
          <p className="text-xl text-amber-800">
            Охотники ледниковой эпохи ждут здесь!
          </p>
          <div className="h-1 w-32 bg-amber-950 mx-auto mt-4"></div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Information */}
          <section className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-amber-950">
              <h2 className="text-3xl font-bold text-amber-950 mb-6 flex items-center gap-3">
                📍 Адрес
              </h2>
              <p className="text-xl text-amber-800 mb-2 font-semibold">
                Кофейня StarTusk
              </p>
              <p className="text-lg text-amber-800 mb-6">
                Ул. Ледяная, дом 13<br/>
                Офис в подземной пещере<br/>
                Восточный округ, Сибирь
              </p>
              <p className="text-amber-700 italic">
                (Ищите большого мамонта перед входом!)
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-amber-950">
              <h2 className="text-3xl font-bold text-amber-950 mb-6 flex items-center gap-3">
                ⏰ Режим работы
              </h2>
              <div className="space-y-3 text-lg">
                <p className="text-amber-800">
                  <span className="font-bold">Понедельник - Пятница:</span><br/>
                  07:00 - 22:00
                </p>
                <p className="text-amber-800">
                  <span className="font-bold">Суббота:</span><br/>
                  08:00 - 23:00
                </p>
                <p className="text-amber-800">
                  <span className="font-bold">Воскресенье:</span><br/>
                  08:00 - 22:00
                </p>
              </div>
              <p className="text-amber-700 mt-4 italic text-sm">
                В ледяные бури (дни экстремального холода) время работы может измениться
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-amber-950">
              <h2 className="text-3xl font-bold text-amber-950 mb-6 flex items-center gap-3">
                📞 Контакты
              </h2>
              <div className="space-y-4 text-lg">
                <p className="text-amber-800">
                  <span className="font-bold">Телефон:</span><br/>
                  +7 (999) 123-45-67
                </p>
                <p className="text-amber-800">
                  <span className="font-bold">Email:</span><br/>
                  info@startusk.ru
                </p>
                <p className="text-amber-800">
                  <span className="font-bold">Instagram:</span><br/>
                  @startusk_coffee
                </p>
                <p className="text-amber-800">
                  <span className="font-bold">Telegram:</span><br/>
                  @startusk_notifications
                </p>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-gradient-to-r from-yellow-100 to-amber-100 rounded-lg shadow-lg p-8 border-4 border-yellow-500">
              <h3 className="text-2xl font-bold text-amber-950 mb-4 flex items-center gap-3">
                🚚 Доставка
              </h3>
              <p className="text-amber-800 mb-3">
                Мы доставляем кофе по всему округу на доисторических ледяных санях!
              </p>
              <p className="text-amber-800 font-semibold text-lg">
                Минимальная сумма заказа: 500 ₽<br/>
                Время доставки: 30-45 минут
              </p>
            </div>
          </section>

          {/* Map Section */}
          <section className="h-full">
            <div className="bg-white rounded-lg shadow-2xl p-8 border-4 border-amber-950 h-full flex flex-col">
              <h2 className="text-3xl font-bold text-amber-950 mb-6">
                🗺️ Карта локации
              </h2>
              
              {/* Map Placeholder */}
              <div className="flex-1 bg-gradient-to-br from-blue-200 to-green-100 rounded-lg border-4 border-amber-300 flex items-center justify-center mb-6 min-h-80">
                <div className="text-center">
                  <div className="text-8xl mb-4">🗺️</div>
                  <p className="text-amber-950 text-xl font-bold mb-4">
                    Интерактивная карта
                  </p>
                  <p className="text-amber-800 text-lg mb-6">
                    StarTusk находится в пещере на Ул. Ледяной, 13
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-amber-800 text-sm">
                    <div>
                      <p className="font-bold">Координаты:</p>
                      <p>60.1699° N</p>
                      <p>98.6842° E</p>
                    </div>
                    <div>
                      <p className="font-bold">Погода:</p>
                      <p>Вечный мороз</p>
                      <p>-30°C</p>
                    </div>
                  </div>
                </div>
              </div>

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2553.0754230666347!2d37.6172!3d55.7558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54a5f5e5e5e5d%3A0x5e5e5e5e5e5e5e5e!2sMoscow!5e0!3m2!1sen!2sru"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              ></iframe>
            </div>
          </section>
        </div>

        {/* Parking & Transport */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-yellow-300">
            <h3 className="text-2xl font-bold text-amber-950 mb-4 flex items-center gap-3">
              🅿️ Парковка
            </h3>
            <p className="text-amber-800 text-lg mb-3">
              Бесплатная парковка на 20 мамонтов (велосипедов)
            </p>
            <p className="text-amber-700 text-sm">
              Парковка саней (автомобилей) - 100 ₽/час
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-yellow-300">
            <h3 className="text-2xl font-bold text-amber-950 mb-4 flex items-center gap-3">
              🚌 Транспорт
            </h3>
            <p className="text-amber-800 text-lg mb-3">
              До кофейни можно добраться на:
            </p>
            <ul className="text-amber-700 space-y-2 text-sm">
              <li>🚂 Метро "Ледяная Шахта" - 5 минут пешком</li>
              <li>🚌 Маршруты №13, №31, №42</li>
              <li>🚕 Такси Uber/Яндекс</li>
              <li>🚁 Ледяной козёл/велосипед</li>
            </ul>
          </div>
        </section>

        {/* Special Services */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-amber-950 mb-6 text-center">
            🎁 Специальные услуги
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-amber-950">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-amber-950 mb-3">Праздники</h3>
              <p className="text-amber-800">
                Проводим корпоративы и приватные вечеринки в стилистике ледниковой эпохи
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-amber-950">
              <div className="text-5xl mb-4">☕</div>
              <h3 className="text-xl font-bold text-amber-950 mb-3">Курсы</h3>
              <p className="text-amber-800">
                Уроки приготовления кофе по древним рецептам мастеров эпохи льда
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-amber-950">
              <div className="text-5xl mb-4">🎂</div>
              <h3 className="text-xl font-bold text-amber-950 mb-3">Торты</h3>
              <p className="text-amber-800">
                Заказывайте торты с тематикой мамонтов к вашим праздникам
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-amber-950 text-white rounded-lg shadow-lg p-10">
          <h2 className="text-3xl font-bold mb-6">
            Готовы посетить StarTusk?
          </h2>
          <p className="text-xl mb-8 text-amber-100">
            Приходите в нашу кофейню и окунитесь в ледниковый период!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/menu"
              className="bg-yellow-500 text-amber-950 font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              📋 Посмотреть меню
            </Link>
            <a
              href="tel:+79991234567"
              className="bg-yellow-500 text-amber-950 font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              📞 Позвонить
            </a>
            <a
              href="mailto:info@startusk.ru"
              className="bg-yellow-500 text-amber-950 font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              ✉️ Написать письмо
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
