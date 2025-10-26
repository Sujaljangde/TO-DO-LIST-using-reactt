import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Read recommended book again", completed: false },
    { id: 2, text: "Vacation planning", completed: false },
    { id: 3, text: "Cook dinner", completed: false },
    { id: 4, text: "Sign up for training", completed: false }
  ])
  const [searchTerm, setSearchTerm] = useState('')
  const [newTodo, setNewTodo] = useState('')

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const addTodo = (e) => {
    e.preventDefault()
    if (newTodo.trim()) {
      const newTodoItem = {
        id: Date.now(),
        text: newTodo.trim(),
        completed: false
      }
      setTodos([...todos, newTodoItem])
      setNewTodo('')
    }
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1 className="main-title">TODO LIST</h1>
        <div className="title-line"></div>
        <h2 className="sub-title">TODO LIST</h2>
      </div>

      {/* Main Card */}
      <div className="card">
        {/* Search Bar */}
        <div className="search-container">
          <div className="search-icon">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search note..."
            className="search-input"
          />
        </div>

        {/* Add Todo */}
        <form onSubmit={addTodo} className="add-form">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add new task..."
            className="todo-input"
          />
          <button type="submit" className="add-button">
            Add
          </button>
        </form>

        {/* Todo List */}
        <div className="todo-list">
          {filteredTodos.map(todo => (
            <div key={todo.id} className="todo-item">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="todo-checkbox"
              />
              <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="delete-button"
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="stats">
          <span>Total: {todos.length}</span>
          <span>Completed: {todos.filter(t => t.completed).length}</span>
          <span>Pending: {todos.filter(t => !t.completed).length}</span>
        </div>
      </div>
    </div>
  )
}

export default App
