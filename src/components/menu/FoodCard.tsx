'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useCart } from '@/lib/store';
import type { FoodItem } from '@/types';
import { Plus } from 'lucide-react';

interface FoodCardProps {
  item: FoodItem;
}

export function FoodCard({ item }: FoodCardProps) {
  const addItem = useCart((state) => state.addItem);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300"
    >
      {/* Изображение */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10" />
        <Image
          src={item.image}
          alt={item.name}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Теги */}
        <div className="absolute top-3 left-3 z-20 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-orange-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Время приготовления */}
        {item.prepTime && (
          <span className="absolute top-3 right-3 z-20 px-2 py-1 bg-black/60 backdrop-blur-sm text-white text-xs rounded-full">
            ⏱ {item.prepTime}
          </span>
        )}
      </div>

      {/* Контент */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2">{item.description}</p>
        
        {/* Калории */}
        {item.calories && (
          <p className="text-zinc-500 text-xs mb-4">{item.calories} ккал</p>
        )}

        {/* Цена и кнопка */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-orange-400">{item.price} ₽</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addItem(item)}
            disabled={!item.isAvailable}
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white px-4 py-2 rounded-full font-medium transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>В корзину</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}