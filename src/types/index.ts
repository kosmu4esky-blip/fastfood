export type Category = 'burgers' | 'pizza' | 'drinks' | 'desserts' | 'combos';

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  tags: string[];
  isAvailable: boolean;
  prepTime?: string;
  calories?: number;
}