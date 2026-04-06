'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Truck, Shield } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FoodCard } from '@/components/menu/FoodCard';
import { CategoryFilter } from '@/components/menu/CategoryFilter';
import { CATEGORIES, MENU_ITEMS } from '@/lib/constants';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredItems = activeCategory
    ? MENU_ITEMS.filter((item) => item.category === activeCategory)
    : MENU_ITEMS;

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Фон с градиентом */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-orange-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/20 via-transparent to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-orange-200 to-orange-400 bg-clip-text text-transparent">
                Голоден?
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Мы доставим!
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-zinc-400 mb-8 max-w-2xl mx-auto">
              Свежие бургеры, пицца и десерты с доставкой за 30 минут. 
              Горячо, вкусно, быстро!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#menu"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors"
              >
                Смотреть меню
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="tel:88001234567"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors"
              >
                Позвонить
              </motion.a>
            </div>
          </motion.div>

          {/* Преимущества */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6">
              <Clock className="w-10 h-10 text-orange-500" />
              <div className="text-left">
                <p className="text-white font-semibold">Быстрая доставка</p>
                <p className="text-zinc-400 text-sm">От 30 минут</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6">
              <Truck className="w-10 h-10 text-orange-500" />
              <div className="text-left">
                <p className="text-white font-semibold">Бесплатно</p>
                <p className="text-zinc-400 text-sm">При заказе от 1000 ₽</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6">
              <Shield className="w-10 h-10 text-orange-500" />
              <div className="text-left">
                <p className="text-white font-semibold">Гарантия качества</p>
                <p className="text-zinc-400 text-sm">Свежие продукты</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Меню */}
      <section id="menu" className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Наше меню
              </span>
            </h2>
            <p className="text-zinc-400 text-lg">Выбирайте и заказывайте любимые блюда</p>
          </motion.div>

          <CategoryFilter
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* О нас */}
      <section id="about" className="py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                  Почему выбирают нас?
                </span>
              </h2>
              <div className="space-y-4 text-zinc-300">
                <p>
                  Мы готовим с любовью и используем только свежие ингредиенты. 
                  Наши повара — настоящие профессионалы своего дела.
                </p>
                <p>
                  Доставка работает круглосуточно, чтобы вы могли насладиться 
                  вкусной едой в любое время дня и ночи.
                </p>
                <ul className="space-y-2 mt-6">
                  <li className="flex items-center gap-2">
                    <span className="text-orange-500">✓</span>
                    Свежие продукты каждый день
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-orange-500">✓</span>
                    Собственное производство
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-orange-500">✓</span>
                    Опытные курьеры
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-orange-500">✓</span>
                    Удобная оплата онлайн
                  </li>
                </ul>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-3xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-9xl">🍔</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Доставка */}
      <section id="delivery" className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Как заказать?
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Выберите блюда', desc: 'Добавьте понравившиеся позиции в корзину' },
              { step: '2', title: 'Оформите заказ', desc: 'Укажите адрес доставки и контакты' },
              { step: '3', title: 'Оплатите', desc: 'Онлайн или наличными при получении' },
              { step: '4', title: 'Получите', desc: 'Курьер доставит заказ за 30 минут' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center"
              >
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}