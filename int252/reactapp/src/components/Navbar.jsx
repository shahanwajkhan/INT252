import React from 'react'

const Navbar = () => {
  return (
    <div className='Nav flex justify-between items-center p-4 bg-gray-200'>
      <div>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsQWraBfrgPdhRFRi7a4nnJYWsRXfWTTsSEw&s" className='w-24 h-25 ' alt="" />
      </div>
      <div className='flex space-x-4'>
        <button className='p-4 text-2xl bg-blue-700 border rounded-2xl'>Home</button>
        <button className='p-4 text-2xl bg-green-700 border rounded-2xl'>About us</button>
        <button className='p-4 text-2xl bg-yellow-200 border rounded-2xl'>Contact us</button>
      </div>
      <div>
        <button className='p-4 text-2xl bg-green-300 border rounded-4xl'>Download app</button>
      </div>
    </div>
  )
}

export default Navbar