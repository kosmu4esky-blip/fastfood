'use client';

import { useState, useEffect } from 'react'; // 👈 Добавлен импорт
import Link from 'next/link';
import { ShoppingCart, Phone } from 'lucide-react';
import { useCart } from '@/lib/store';
import { motion } from 'framer-motion';

export function Header() {
  const totalItems = useCart((state) => state.getTotalItems());
  
  // 👈 Решение проблемы гидратации: рендерим бейдж только на клиенте
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Логотип */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-3xl">🍔</span>
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              QuickBite
            </span>
          </Link>

          {/* Навигация */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/#menu" className="text-zinc-300 hover:text-white transition-colors">
              Меню
            </Link>
            <Link href="/#about" className="text-zinc-300 hover:text-white transition-colors">
              О нас
            </Link>
            <Link href="/#delivery" className="text-zinc-300 hover:text-white transition-colors">
              Доставка
            </Link>
            <Link href="/#contacts" className="text-zinc-300 hover:text-white transition-colors">
              Контакты
            </Link>
          </nav>

          {/* Правая часть */}
          <div className="flex items-center gap-4">
            {/* Телефон */}
            <a href="tel:88001234567" className="hidden sm:flex items-center gap-2 text-zinc-300 hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">8 (800) 123-45-67</span>
            </a>

            {/* Корзина */}
            <Link href="/cart" className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="hidden sm:inline font-medium">Корзина</span>
                
                {/* 👈 Изменено: добавлено isMounted && перед условием */}
                {isMounted && totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </motion.div>
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
}