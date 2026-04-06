'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CreditCard, MapPin, Phone, Mail, User, ArrowLeft, CheckCircle } from 'lucide-react';
import { useCart } from '@/lib/store';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  if (items.length === 0 && !isSuccess) {
    router.push('/cart');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Имитация обработки платежа
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setIsSuccess(true);
    clearCart();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-zinc-950">
        <Header />
        <main className="pt-32 pb-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Заказ оформлен!
              </h1>
              <p className="text-zinc-400 mb-8">
                Спасибо за заказ! Мы скоро свяжемся с вами для подтверждения.
              </p>
              <button
                onClick={() => router.push('/')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-medium transition-colors"
              >
                Вернуться на главную
              </button>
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
      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Назад
            </button>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Оформление заказа
            </h1>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Контактная информация */}
              <div className="bg-zinc-900 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">
                  Контактная информация
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 text-sm mb-2">
                      <User className="inline w-4 h-4 mr-1" />
                      Имя
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="Иван Иванов"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-sm mb-2">
                      <Phone className="inline w-4 h-4 mr-1" />
                      Телефон
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="+7 (999) 999-99-99"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-zinc-400 text-sm mb-2">
                      <Mail className="inline w-4 h-4 mr-1" />
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="example@mail.ru"
                    />
                  </div>
                </div>
              </div>

              {/* Адрес доставки */}
              <div className="bg-zinc-900 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">
                  Адрес доставки
                </h2>
                <div>
                  <label className="block text-zinc-400 text-sm mb-2">
                    <MapPin className="inline w-4 h-4 mr-1" />
                    Адрес
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                    placeholder="г. Москва, ул. Примерная, д. 1, кв. 10"
                  />
                </div>
              </div>

              {/* Оплата */}
              <div className="bg-zinc-900 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">
                  Оплата картой
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-zinc-400 text-sm mb-2">
                      <CreditCard className="inline w-4 h-4 mr-1" />
                      Номер карты
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      required
                      maxLength={19}
                      value={formData.cardNumber}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="0000 0000 0000 0000"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-400 text-sm mb-2">
                        Срок действия
                      </label>
                      <input
                        type="text"
                        name="cardExpiry"
                        required
                        maxLength={5}
                        value={formData.cardExpiry}
                        onChange={handleChange}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 text-sm mb-2">
                        CVC/CVV
                      </label>
                      <input
                        type="text"
                        name="cardCvc"
                        required
                        maxLength={3}
                        value={formData.cardCvc}
                        onChange={handleChange}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                        placeholder="123"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Итого и кнопка */}
              <div className="bg-zinc-900 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-zinc-400">Итого к оплате:</span>
                  <span className="text-3xl font-bold text-white">
                    {getTotalPrice()} ₽
                  </span>
                </div>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-zinc-700 text-white py-4 rounded-full font-bold text-lg transition-colors"
                >
                  {isProcessing ? 'Обработка...' : `Оплатить ${getTotalPrice()} ₽`}
                </button>
                <p className="text-zinc-500 text-sm text-center mt-4">
                  🔒 Безопасная оплата. Ваши данные защищены.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}