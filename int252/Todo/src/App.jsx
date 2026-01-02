import React from 'react'

const App = () => {
  let [count , setCount] = React.useState(0);
  function handleAdd(){
    setCount(count++);
  }
  function handleSub(){
    setCount(count--);
  }
  return (
    <div className='flex justify-center items-center gap-4 mt-60 bg-slate-300 h-40 w-1/4 mx-auto rounded-lg'>
      <button onClick={handleAdd} className="border-2 border-black px-2 py-1 rounded-lg
       bg-green-400 hover:bg-green-500">
        +
      </button>
      <div>{count}</div>
      <button onClick={handleSub} className='border-2 border-black px-2 py-1 rounded-lg 
      bg-green-400 hover:bg-green-500'>
        -
      </button>
    </div>
  )
}

export default App