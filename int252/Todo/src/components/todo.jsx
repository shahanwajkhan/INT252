import React, { useState } from 'react'

const todo = () => {
    let [input , setInput] = useState()
    function handleInput(){

    }
  return (
    <div>
        <div>
            <input onChange={{0}} {setInput}/>
            <button onClick={handleInput} className='text-white p-4 text-3xl border rounded bg-blue-300'> Add todo</button>
        </div>
        <div className='p-4 text-4xl bg-amber-700 text-white flex justify-center'>
            <input type="text" />
            <button className='border p-3 justify evenly '>

            </button>
        </div>
    </div>

  )
}

export default todo