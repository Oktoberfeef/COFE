'use client';

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-b from-amber-50 to-yellow-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-amber-950 mb-4">
            🦣 О кофейне StarTusk 🦣
          </h1>
          <p className="text-xl text-amber-800">
            История в каждой чашке кофе
          </p>
          <div className="h-1 w-32 bg-amber-950 mx-auto mt-4"></div>
        </div>

        {/* Origin Story */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-amber-950">
              <h2 className="text-3xl font-bold text-amber-950 mb-6">
                📖 История рождения StarTusk
              </h2>
              <p className="text-amber-800 text-lg mb-4 leading-relaxed">
                StarTusk была основана в 2024 году командой археологов-любителей, 
                которые нашли в сибирской вечной мерзлоте древние чашки для кофе. 
                Вдохновлённые этой находкой, они решили создать уникальное место, 
                где современный человек может прочувствовать дух ледниковой эпохи.
              </p>
              <p className="text-amber-800 text-lg leading-relaxed">
                Кофейня стала не просто местом для чашки кофе, а порталом в прошлое, 
                где мамонты когда-то бродили по ледистым полям Евразии.
              </p>
            </div>

            <div className="flex items-center justify-center bg-gradient-to-br from-amber-100 to-yellow-100 rounded-lg p-12 h-80">
              <div className="text-9xl">🦣</div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="mb-12">
          <div className="bg-amber-950 text-white rounded-lg shadow-lg p-10">
            <h2 className="text-3xl font-bold mb-6 text-center">
              🎯 Наша миссия
            </h2>
            <p className="text-xl text-amber-100 leading-relaxed text-center max-w-3xl mx-auto">
              Вдохнуть в жизнь людей частицу величия древних времён через кофе и общение. 
              Мы верим, что каждая чашка - это не просто напиток, а путешествие в мир, 
              где величественные создания жили в гармонии с природой.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-amber-950 mb-8 text-center">
            💎 Наши ценности
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-yellow-300">
              <div className="text-5xl mb-4">☕</div>
              <h3 className="text-2xl font-bold text-amber-950 mb-4">Качество</h3>
              <p className="text-amber-800">
                Только лучший кофе из лучших регионов мира. Мы выбираем каждое зёрно 
                как мамонт выбирал свою еду - со знанием и достоинством.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-yellow-300">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold text-amber-950 mb-4">Экология</h3>
              <p className="text-amber-800">
                Мы поддерживаем фермеров, выращивающих кофе устойчивым способом. 
                Часть прибыли идёт на охрану исчезающих видов животных.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-yellow-300">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-2xl font-bold text-amber-950 mb-4">Сообщество</h3>
              <p className="text-amber-800">
                StarTusk - это место встреч, где люди становятся частью древнего мира, 
                где каждый клиент - охотник, исследователь и друг.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-yellow-300">
              <div className="text-5xl mb-4">🔥</div>
              <h3 className="text-2xl font-bold text-amber-950 mb-4">Традиция</h3>
              <p className="text-amber-800">
                Мы готовим по древним рецептам, сохраняя способы приготовления, 
                которые пережили ледниковую эпоху.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-yellow-300">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-amber-950 mb-4">Инновация</h3>
              <p className="text-amber-800">
                Мы сочетаем древние методы с современными технологиями, 
                создавая уникальный опыт для наших гостей.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-yellow-300">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-2xl font-bold text-amber-950 mb-4">Забота</h3>
              <p className="text-amber-800">
                К природе, к животным, к нашим клиентам. Каждый день мы заботимся 
                о том, чтобы создать тепло, как костёр в ледниковый период.
              </p>
            </div>
          </div>
        </section>

        {/* Coffee Philosophy */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex items-center justify-center bg-gradient-to-br from-yellow-100 to-amber-100 rounded-lg p-12 h-80">
              <div className="text-9xl">🔥</div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-4 border-amber-950">
              <h2 className="text-3xl font-bold text-amber-950 mb-6">
                🔥 Философия приготовления кофе
              </h2>
              <p className="text-amber-800 text-lg mb-4 leading-relaxed">
                Каждая чашка кофе в StarTusk - это результат тщательного отбора зёрен, 
                обжарки на идеальной температуре и приготовления с уважением к ремеслу.
              </p>
              <p className="text-amber-800 text-lg mb-4 leading-relaxed">
                Мы верим, что кофе должен пробуждать в человеке охотника, исследователя, 
                путешественника. Как мамонт, идущий через ледники, кофе должен дарить 
                силу и уверенность.
              </p>
              <p className="text-amber-800 text-lg leading-relaxed font-semibold">
                В каждой чашке - часть истории, часть природы, часть нашей любви к этому напитку.
              </p>
            </div>
          </div>
        </section>

        {/* Team Quote */}
        <section className="text-center mb-12">
          <blockquote className="bg-gradient-to-r from-amber-100 to-yellow-100 rounded-lg shadow-lg p-12 border-l-8 border-amber-950">
            <p className="text-3xl font-serif italic text-amber-950 mb-4">
              "Клиент не мамонт - не вымрет!"
            </p>
            <p className="text-amber-800 font-bold">
              — Девиз StarTusk, основатели кофейни
            </p>
          </blockquote>
        </section>

        {/* Closing */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-amber-950 mb-6">
            Приходите в StarTusk!
          </h2>
          <p className="text-xl text-amber-800 mb-8 max-w-2xl mx-auto">
            Почувствуйте дух ледниковой эпохи, попробуйте лучший кофе и присоединитесь 
            к нашему сообществу охотников за идеальным вкусом.
          </p>
          <a
            href="/location"
            className="inline-block bg-amber-950 text-white px-12 py-4 rounded-lg hover:bg-amber-900 transition-colors shadow-lg font-bold text-lg"
          >
            📍 Узнать где нас найти
          </a>
        </section>
      </div>
    </div>
  );
}
