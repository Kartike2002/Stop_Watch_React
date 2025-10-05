// ...existing code...
import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)

  const formatTime = (t) => {
    const minutes = `0${Math.floor((t / 60000) % 60)}`.slice(-2)
    const seconds = `0${Math.floor((t / 1000) % 60)}`.slice(-2)
    const milliseconds = `0${Math.floor((t % 1000) / 10)}`.slice(-2)
    return `${minutes}:${seconds}:${milliseconds}`
  }

  const handleToggle = () => {
    if (isRunning) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
      setIsRunning(false)
    } else {
      setIsRunning(true)
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 200)
      }, 200)
    }
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <>
      <div className="min-h-screen flex items-center justify-center p-4 bg-yellow-200">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl p-6 rounded-xl bg-yellow-100 shadow-md flex flex-col items-center gap-6">
          <div className="w-40 h-40 sm:w-48 md:w-56 lg:w-64 bg-yellow-400 rounded-full flex items-center justify-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">{formatTime(time)}</h2>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="w-full flex justify-center">
            <button
              type="button"
              aria-pressed={isRunning}
              onClick={handleToggle}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold"
            >
              {isRunning ? 'Stop' : 'Start'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
// ...existing code...