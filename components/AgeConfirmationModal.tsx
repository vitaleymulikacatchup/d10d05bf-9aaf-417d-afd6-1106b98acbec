'use client'

import { useState, useEffect } from 'react'

const AgeConfirmationModal = () => {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Show modal after a short delay to simulate the behavior seen in screenshots
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const handleConfirm = () => {
    setIsOpen(false)
    // Store confirmation in localStorage to avoid showing again
    localStorage.setItem('ageConfirmed', 'true')
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop">
      <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 max-w-md mx-4 text-center relative">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Mascot/Character */}
        <div className="mb-6">
          <div className="w-24 h-24 mx-auto bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <div className="w-16 h-16 bg-purple-400 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🎭</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-4">
          Підтвердження віку
        </h2>

        {/* Description */}
        <p className="text-white/90 mb-8 leading-relaxed">
          Продовжуючи користуватися MEGOGO, ви підтверджуєте, що вам виповнилося 21 рік, та погоджуєтесь із Угодою користувача та Політикою конфіденційності
        </p>

        {/* Confirm button */}
        <button
          onClick={handleConfirm}
          className="w-full bg-white text-purple-600 font-semibold py-3 px-6 rounded-xl hover:bg-gray-100 transition-colors"
        >
          Підтверджую
        </button>
      </div>
    </div>
  )
}

export default AgeConfirmationModal