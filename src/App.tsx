import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-yellow-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="text-6xl mb-4">🌻</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Para Ti</h1>
        <p className="text-xl text-gray-600 mb-8">A special project made with love</p>
        
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
          <p className="text-2xl font-semibold text-yellow-600 mb-4">Counter: {count}</p>
          <button
            onClick={() => setCount((c) => c + 1)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200 transform hover:scale-105"
          >
            Click me!
          </button>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>🚀 Vite + React + TypeScript</p>
        </div>
      </div>
    </div>
  )
}

export default App
