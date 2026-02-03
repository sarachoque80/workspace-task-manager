import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
        Workspace Task Manager
      </h1>
      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 shadow-xl">
        <button 
          onClick={() => setCount((count) => count + 1)}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg transition-colors font-medium"
        >
          count is {count}
        </button>
        <p className="mt-4 text-slate-400">
          Edit <code>src/App.tsx</code> to save to reload.
        </p>
      </div>
    </div>
  )
}

export default App
