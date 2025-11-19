import React, { useState, useEffect } from 'react'

function App() {
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number}>>([])

  // Generate floating particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = []
      for (let i = 0; i < 15; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 1
        })
      }
      setParticles(newParticles)
    }

    generateParticles()
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1)_0%,rgba(0,0,0,0)_70%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_20%,rgba(255,255,255,0.1)_50%,transparent_80%)] animate-shimmer"></div>
      </div>

      {/* Floating particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-white bg-opacity-20 animate-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDuration: `${Math.random() * 10 + 10}s`,
            animationDelay: `${Math.random() * 5}s`
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <div className="text-center max-w-2xl px-4 backdrop-blur-sm bg-white bg-opacity-10 rounded-2xl p-8 shadow-2xl border border-white border-opacity-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in">
            欢迎使用我们的应用
          </h1>
          <p className="text-lg md:text-xl text-white text-opacity-90 mb-8 animate-fade-in-delay">
            这是一个简洁美观的React应用模板，基于Vite、TypeScript和Tailwind CSS构建。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
            <button className="px-6 py-3 bg-white text-indigo-600 rounded-lg shadow-lg hover:bg-indigo-50 transition-all duration-300 transform hover:-translate-y-1 font-medium">
              开始使用
            </button>
            <button className="px-6 py-3 bg-transparent text-white border-2 border-white rounded-lg shadow-lg hover:bg-white hover:bg-opacity-10 transition-all duration-300 font-medium">
              了解更多
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App