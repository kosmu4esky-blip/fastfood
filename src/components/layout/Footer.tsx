import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* О компании */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🍔</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                QuickBite
              </span>
            </div>
            <p className="text-zinc-400 mb-4 max-w-md">
              Быстрая доставка вкусной еды прямо к вашей двери. 
              Свежие ингредиенты, честные цены, любовь в каждом блюде.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                
              </a>
            </div>
          </div>

          {/* Меню */}
          <div>
            <h3 className="text-white font-semibold mb-4">Меню</h3>
            <ul className="space-y-2">
              <li><Link href="/menu?category=burgers" className="text-zinc-400 hover:text-white transition-colors">Бургеры</Link></li>
              <li><Link href="/menu?category=pizza" className="text-zinc-400 hover:text-white transition-colors">Пицца</Link></li>
              <li><Link href="/menu?category=combos" className="text-zinc-400 hover:text-white transition-colors">Комбо</Link></li>
              <li><Link href="/menu?category=drinks" className="text-zinc-400 hover:text-white transition-colors">Напитки</Link></li>
            </ul>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-zinc-400">
                <MapPin className="w-4 h-4" />
                <span>г. Москва, ул. Примерная, 123</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <Phone className="w-4 h-4" />
                <a href="tel:88001234567" className="hover:text-white transition-colors">8 (800) 123-45-67</a>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@quickbite.ru" className="hover:text-white transition-colors">info@quickbite.ru</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Нижняя часть */}
        <div className="border-t border-zinc-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            © 2024 QuickBite. Все права защищены.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-zinc-500 hover:text-white transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="text-zinc-500 hover:text-white transition-colors">
              Пользовательское соглашение
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}