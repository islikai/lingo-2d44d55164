import React from 'react'

function App() {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 animate-fade-in">
          欢迎使用我们的应用
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 animate-fade-in-delay">
          这是一个简洁美观的React应用模板，基于Vite、TypeScript和Tailwind CSS构建。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-300 transform hover:-translate-y-1">
            开始使用
          </button>
          <button className="px-6 py-3 bg-white text-indigo-600 border border-indigo-200 rounded-lg shadow-sm hover:bg-indigo-50 transition-all duration-300">
            了解更多
          </button>
        </div>
      </div>
    </div>
  )
}

export default App