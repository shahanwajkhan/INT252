import React from 'react'

const App = () => {
  return (
      <div className='grid grid-cols-2 bg-amber-600'>
          <form className='space-y-4 border flex flex-col justify-center items-center p-3' action="">
              Name: <input className='border p-3 text-xl rounded-full' type="text" placeholder='Name' />
              Email: <input className='border p-3 text-xl rounded-full' type="text" placeholder='Email' />
              Password: <input className='border p-3 text-xl rounded-full' type="text" placeholder='Password' />
              <button className='border p-3 text-xl rounded-full'>Submit</button>
          </form>
          <div className='border p-2'>
              <img className=' ' src="  https://imagesvs.oneindia.com/webp/hi/img/2014/03/23-modi-600.jpg" alt="" />
          </div>
      </div>
  )
}

export default App 