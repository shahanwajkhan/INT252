import React, { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)

  function handleAdd() {
    setCount(count + 1)
  }

  function handleSub() {
    setCount(count - 1)
  }

  function handleReset() {
    setCount(0)
  }

  return (
    <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-300 to-blue-500'>
      <div className='bg-white p-12 rounded-lg shadow-2xl flex flex-col items-center gap-8'>
        <h1 className='text-5xl font-bold text-blue-600'>Counter App</h1>
        <div className='text-8xl font-black text-blue-600 drop-shadow-lg'>{count}</div>
        <div className='flex gap-8'>
          <button onClick={handleSub} className='bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg text-3xl transition transform hover:scale-110 shadow-lg'>-</button>
          <button onClick={handleReset} className='bg-gray-500 hover:bg-gray-600 text-white font-bold py-4 px-8 rounded-lg text-3xl transition transform hover:scale-110 shadow-lg'>Reset</button>
          <button onClick={handleAdd} className='bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-3xl transition transform hover:scale-110 shadow-lg'>+</button>
        </div>
      </div>
    </div>
  )
}

export default App