import Image from 'next/image'

const Hero = () => {
  return (
    <section className="relative min-h-[600px] bg-hero-gradient overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] bg-repeat opacity-20"></div>
      </div>

      {/* Champions League Logo */}
      <div className="absolute top-8 right-8 z-10">
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <div className="text-white text-xs font-bold text-center leading-tight">
            UEFA<br/>CHAMPIONS<br/>LEAGUE
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Exclusive Badge */}
            <div className="inline-block">
              <span className="bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold">
                ЕКСКЛЮЗИВНО
              </span>
            </div>

            {/* Match Info */}
            <div className="space-y-4">
              <div className="text-white/80 text-lg">
                22:00, 22 жовтня | Студія 21:00
              </div>
              
              {/* Teams */}
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-black font-bold text-xs">RM</span>
                    </div>
                  </div>
                  <div className="text-white text-sm">Реал Мадрид</div>
                </div>
                
                <div className="text-white text-2xl font-bold">VS</div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xs">J</span>
                    </div>
                  </div>
                  <div className="text-white text-sm">Ювентус</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary px-8 py-3 text-lg">
                Дивитися зараз
              </button>
              <button className="btn-secondary px-8 py-3 text-lg">
                Детальніше
              </button>
            </div>
          </div>

          {/* Right Content - Players */}
          <div className="relative">
            <div className="flex justify-center items-center space-x-4">
              {/* Player 1 */}
              <div className="relative">
                <div className="w-48 h-64 bg-gradient-to-b from-transparent to-black/50 rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                    <span className="text-white text-sm">Player 1</span>
                  </div>
                </div>
              </div>
              
              {/* Player 2 */}
              <div className="relative">
                <div className="w-48 h-64 bg-gradient-to-b from-transparent to-black/50 rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-gray-600 flex items-center justify-center">
                    <span className="text-white text-sm">Player 2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  )
}

export default Hero