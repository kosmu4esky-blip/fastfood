'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, CreditCard, Lock } from 'lucide-react';
import { useCart } from '@/lib/store';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-950">
        <Header />
        <main className="pt-24 md:pt-40 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <ShoppingCart className="w-24 h-24 mx-auto text-zinc-700 mb-6" />
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Корзина пуста
              </h1>
              <p className="text-zinc-400 mb-8">
                Добавьте что-нибудь вкусное из нашего меню
              </p>
              <Link
                href="/#menu"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-medium transition-colors"
              >
                Перейти к меню
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <Header />
      {/* Увеличил отступ pt-40, чтобы контент не заезжал под хедер */}
      <main className="pt-24 md:pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Корзина
            </h1>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Список товаров */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-zinc-900 rounded-2xl p-4 flex gap-4"
                  >
                    {/* ✅ Исправленное изображение с корректными размерами */}
                    <div className="w-24 h-24 flex-shrink-0 bg-zinc-800 rounded-xl overflow-hidden relative">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold mb-1 truncate">
                        {item.name}
                      </h3>
                      <p className="text-orange-400 font-bold text-lg">
                        {item.price} ₽
                      </p>
                      
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white transition-colors disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-white font-medium w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto text-red-400 hover:text-red-300 transition-colors p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                <button
                  onClick={clearCart}
                  className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors mt-4"
                >
                  Очистить корзину
                </button>
              </div>

              {/* Итого */}
              <div className="lg:col-span-1">
                {/* sticky top-40, чтобы блок не прятался за хедер при скролле */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-zinc-900 rounded-2xl p-6 sticky top-24 md:top-40"
                >
                  <h2 className="text-xl font-bold text-white mb-6">Ваш заказ</h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-zinc-400">
                      <span>Товары</span>
                      <span>{items.reduce((acc, item) => acc + item.quantity, 0)} шт.</span>
                    </div>
                    <div className="border-t border-zinc-800 pt-3 flex justify-between text-white text-lg font-bold">
                      <span>Итого</span>
                      <span>{getTotalPrice()} ₽</span>
                    </div>
                  </div>

                  <Link
                    href="/checkout"
                    onClick={() => setIsCheckingOut(true)}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-full font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-5 h-5" />
                    Оформить заказ
                  </Link>
                  
                  {/* Добавил текст как на скриншоте */}
                  <div className="flex items-center justify-center gap-1 mt-3 text-zinc-500 text-xs">
                    <Lock className="w-3 h-3" />
                    <span>Безопасная оплата</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}