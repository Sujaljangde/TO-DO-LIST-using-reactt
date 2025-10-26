import DoneItem from './DoneItem'

const DoneList = ({ doneTodos, onDelete, onRestore }) => {
  if (doneTodos.length === 0) {
    return null
  }

  // Group by completion date
  const groupedTodos = doneTodos.reduce((groups, todo) => {
    const date = new Date(todo.completedAt).toLocaleDateString()
    if (!groups[date]) groups[date] = []
    groups[date].push(todo)
    return groups
  }, {})

  return (
    <div className="space-y-6 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
      {Object.entries(groupedTodos).map(([date, todos]) => (
        <div key={date} className="border-l-4 border-green-500 pl-4">
          <h3 className="text-green-600 font-semibold text-sm mb-3 flex items-center gap-2">
            <span>📅</span>
            Completed on {date}
          </h3>
          <div className="space-y-3">
            {todos.map(todo => (
              <DoneItem
                key={todo.id}
                todo={todo}
                onDelete={onDelete}
                onRestore={onRestore}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default DoneList