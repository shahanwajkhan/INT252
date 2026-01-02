import React, { useState } from 'react'

export const App = () => {
  const [input, setInput] = useState('')
  const [todos, setTodos] = useState([])

  function handleAddTodo() {
    if (input.trim()) {
      setTodos([...todos, input])
      setInput('')
    }
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index))
  }

  return (
    <div className='p-5 text-center space-y-7'>
      <h1 className='text-5xl font-bold text-blue-600'>My Todo App</h1>
      <div className='flex justify-center gap-4'>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
          className='border-2 p-3 text-2xl rounded'
          type="text"
          placeholder="Enter a todo"
        />
        <button onClick={handleAddTodo} className='text-white p-3 text-2xl border rounded bg-blue-900 hover:bg-blue-800'>Add Todo</button>
      </div>
      <div className='max-w-2xl mx-auto'>
        {todos.map((todo, index) => (
          <div key={index} className='p-4 text-2xl bg-amber-700 text-white flex justify-between items-center mt-4 rounded'>
            <span>{todo}</span>
            <button onClick={() => deleteTodo(index)} className='border p-2 bg-red-800 hover:bg-red-900 rounded'>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
