'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// 👇 ИЗМЕНЕНИЕ ЗДЕСЬ: добавлено readonly
interface CategoryFilterProps {
  categories: readonly {
    readonly id: string;
    readonly name: string;
    readonly icon: string;
  }[];
  activeCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

export function CategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {/* Все категории */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onSelectCategory(null)}
        className={cn(
          'px-6 py-3 rounded-full font-medium transition-all',
          activeCategory === null
            ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
            : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
        )}
      >
        🍽️ Все
      </motion.button>

      {/* Категории */}
      {categories.map((category) => (
        <motion.button
          key={category.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectCategory(category.id)}
          className={cn(
            'px-6 py-3 rounded-full font-medium transition-all',
            activeCategory === category.id
              ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
              : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
          )}
        >
          {category.icon} {category.name}
        </motion.button>
      ))}
    </div>
  );
}