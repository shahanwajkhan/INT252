import React from 'react'

const App = () => {
  return (
       
          <div className='grid grid-cols-2 bg-amber-600'>
              <form className='space-y-4 border flex flex-col justify-center items-center p-3  bg-amber-600' action="">
                 Name: <input className='border p-3 text-xl text-black rounded-full bg-blue-300' type="text" placeholder='Name' />
                 Email: <input className='border p-3 text-xl text-black rounded-full bg-blue-300' type="text" placeholder='Email' />
                 Password: <input className='border p-3 text-xl text-black rounded-full bg-blue-300' type="text" placeholder='Password' />
                 <button className='border p-3 text-xl text-black rounded-full bg-blue-300'>Submit</button>
              </form>
              <div className='border p-3'>
                  <img src="https://i.ytimg.com/vi/ZG4JQX4BO9A/maxresdefault.jpg" alt="" />
              </div>
           </div>
     
  )
}

export default App 