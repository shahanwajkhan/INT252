import React from 'react'

const Navbar = () => {
    return (<div className="Nav flex justify-between items-center p-4 bg-slate-300">
        <div>
            <img src=" https://images.shiksha.com/mediadata/images/articles/1655635763phpVQHm5C.jpeg" className='w-28' />
        </div>
        <div>
            <button className='p-4 text-2xl bg-green-700 border space-x-4'>Home</button>
            <button className='p-4 text-2xl bg-green-700 border space-x-4'>About us</button>
            <button className='p-4 text-2xl bg-green-700 border space-x-4'>Contact</button>
        </div>
        <div>
            <button className='p-4 text-2xl bg-red-400 border space-x-4 rounded-2xl'>Download App</button>
        </div>
    </div>

    )
}

export default Navbar