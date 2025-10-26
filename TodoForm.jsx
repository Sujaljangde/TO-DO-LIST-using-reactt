import { useState } from 'react'

const TodoForm = ({ onAdd }) => {
  const [input, setInput] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAdd(input)
      setInput('')
      // Add success animation
      const button = e.target.querySelector('button[type="submit"]')
      button.classList.add('animate-bounce')
      setTimeout(() => button.classList.remove('animate-bounce'), 1000)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className={`relative transition-all duration-300 ${isFocused ? 'scale-105' : 'scale-100'}`}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="✍️ What's your next mission?..."
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all duration-300 bg-white/80 backdrop-blur-sm placeholder-gray-400"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed font-semibold shadow-lg hover:shadow-xl"
        >
          <span className="flex items-center gap-2">
            🚀 Add
          </span>
        </button>
      </div>
      {!input.trim() && (
        <div className="flex items-center gap-2 mt-3 text-orange-500 text-sm ml-1">
          <span>💡</span>
          <span>Type something amazing to add!</span>
        </div>
      )}
    </form>
  )
}

export default TodoForm