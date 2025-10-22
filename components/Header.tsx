'use client'

import { useState } from 'react'
import { Search, Menu, X } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    'ТЕЛЕКАНАЛИ',
    'ФІЛЬМИ',
    'МУЛЬТФІЛЬМИ',
    'СЕРІАЛИ',
    'ШОУ',
    'СПОРТ',
    'ОСВІТА'
  ]

  return (
    <>
      <header className="bg-black/95 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-bold text-white tracking-wider">
                MEGOGO
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium"
                >
                  {item}
                </a>
              ))}
              <button className="text-gray-300 hover:text-white transition-colors duration-200">
                <Menu className="w-5 h-5" />
              </button>
            </nav>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              <button className="text-gray-300 hover:text-white transition-colors duration-200">
                <Search className="w-5 h-5" />
              </button>
              
              <button className="hidden sm:block px-4 py-2 border border-gray-600 text-white rounded-md hover:bg-gray-800 transition-colors duration-200 text-sm">
                Тарифи
              </button>
              
              <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-300">
                <span>UA</span>
                <span className="text-gray-500">|</span>
                <button className="hover:text-white transition-colors duration-200">
                  УВІЙТИ
                </button>
              </div>

              {/* Mobile menu button */}
              <button
                className="lg:hidden text-gray-300 hover:text-white transition-colors duration-200"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-sm border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="py-4 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="block text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium py-2"
                >
                  {item}
                </a>
              ))}
              <div className="pt-4 border-t border-gray-800">
                <button className="block w-full text-left px-4 py-2 border border-gray-600 text-white rounded-md hover:bg-gray-800 transition-colors duration-200 text-sm mb-4">
                  Тарифи
                </button>
                <div className="flex items-center space-x-4 text-sm text-gray-300">
                  <span>UA</span>
                  <button className="hover:text-white transition-colors duration-200">
                    УВІЙТИ
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Header