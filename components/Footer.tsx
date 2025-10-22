import { Facebook, Instagram, MessageCircle, Send, TikTok, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1 - Users & Partners */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Користувачам і партнерам</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Все про передплати</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Програма лояльності</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Активувати промокод</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Умови користувача</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Політика конфіденційності</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Доступність</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Про нас</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Розважально MEGOGO разом</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Спосіб оплати</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Вакансії</a></li>
              <li><a href="#" className="hover:text-white transition-colors">MEGOGO BOOKS</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Листівки близьким на MEGOGO</a></li>
            </ul>
          </div>

          {/* Column 2 - Partners */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Партнерам</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Вихідні дані</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Структура власності</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Контакти</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Гайдлайн</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Передача контенту</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Онлайн-кінотеатр</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Додати контент</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Партнерська програма</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Дистрибуція передплат</a></li>
            </ul>
          </div>

          {/* Column 3 - Support */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Підтримка користувачів</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Усі контакти</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Питання та відповіді</a></li>
            </ul>
            
            <div className="mt-8">
              <div className="text-2xl font-bold mb-4">0 800 60 12 34</div>
              <div className="text-sm text-gray-400 mb-2">За дзвінки з мобільних та міських телефонів</div>
              <div className="text-sm text-gray-300 mb-1">+380 93 555 51 25</div>
              <div className="text-sm text-gray-300 mb-4">+380 67 555 51 25</div>
              <div className="text-blue-400">support@megogo.net</div>
            </div>
          </div>

          {/* Column 4 - Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Ми в соцмережах</h3>
            <div className="flex space-x-4 mb-8">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Send className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                <TikTok className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* App Download Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <h3 className="text-lg font-semibold mb-6">Наші застосунки</h3>
          <div className="flex flex-wrap gap-4">
            <div className="bg-gray-800 rounded-lg p-4 flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-700 rounded"></div>
              <div>
                <div className="text-xs text-gray-400">Available for</div>
                <div className="text-sm font-medium">Smart TV</div>
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-700 rounded"></div>
              <div>
                <div className="text-xs text-gray-400">Download on the</div>
                <div className="text-sm font-medium">App Store</div>
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-700 rounded"></div>
              <div>
                <div className="text-xs text-gray-400">Get it on</div>
                <div className="text-sm font-medium">Google Play</div>
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-700 rounded"></div>
              <div>
                <div className="text-xs text-gray-400">Download on the</div>
                <div className="text-sm font-medium">AppGallery</div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>© 2025 MEGOGO. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer