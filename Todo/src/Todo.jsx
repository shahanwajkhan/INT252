import React, { useState } from 'react'

const Todo = () => {
    const [input, setInput] = useState('')
    const [todos, setTodos] = useState([])

    function handleInput() {
        if (input.trim()) {
            setTodos([...todos, input])
            setInput('')
        }
    }

    function deleteTodo(index) {
        setTodos(todos.filter((_, i) => i !== index))
    }

    return (
        <div>
            <div className='p-5 text-center space-x-7'>
                <input
                    value={input}
                    onChange={(e) => { setInput(e.target.value) }}
                    className='border p-3 text-4xl'
                    type="text"
                    placeholder="Enter a todo"
                />
                <button onClick={handleInput} className='text-white p-3 text-3xl border rounded bg-blue-900'>Add Todo</button>
                <div>
                    {todos.map((todo, index) => (
                        <div key={index} className='p-4 text-4xl bg-amber-700 text-white flex justify-between items-center mt-4'>
                            <span>{todo}</span>
                            <button onClick={() => deleteTodo(index)} className='border p-3 bg-red-800'>Delete Todo</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Todo;
