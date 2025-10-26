import { useState } from 'react'

const DoneItem = ({ todo, onDelete, onRestore }) => {
  const [isDeleting, setIsDeleting] = useState(false)
  const [isRestoring, setIsRestoring] = useState(false)

  const handleDelete = () => {
    if (window.confirm('Permanently delete this completed task?')) {
      setIsDeleting(true)
      setTimeout(() => {
        onDelete(todo.id)
      }, 300)
    }
  }

  const handleRestore = () => {
    setIsRestoring(true)
    setTimeout(() => {
      onRestore(todo.id)
    }, 300)
  }

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className={`bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-4 transition-all duration-300 ${
      isDeleting || isRestoring ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
    }`}>
      <div className="flex items-center gap-4">
        {/* Completion Icon */}
        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-lg">✓</span>
        </div>

        {/* Todo Content */}
        <div className="flex-1 min-w-0">
          <p className="text-gray-600 text-lg font-medium leading-relaxed line-through">
            {todo.text}
          </p>
          <p className="text-green-600 text-sm mt-1 flex items-center gap-1">
            <span>✅</span>
            Completed at {formatTime(todo.completedAt)}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {/* Restore Button */}
          <button
            onClick={handleRestore}
            className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
            title="Restore task"
          >
            <span className="text-white font-bold text-lg">↶</span>
          </button>

          {/* Delete Button */}
          <button
            onClick={handleDelete}
            className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
            title="Permanently delete"
          >
            <span className="text-white font-bold text-lg">×</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default DoneItem