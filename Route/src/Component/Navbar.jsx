import React from 'react'
import { Link } from 'react-router-dom'
const App = () => {
    return (
        <>
            <div className="flex justify-evenly items-center bg-green-600 h-16">
                <div className="flex space-x-16">
                    <p>
                        <Link to="/">Home </Link>
                    </p>
                    <p>
                        <Link to="/about">About </Link>
                    </p>
                    <p>
                        <Link to="/contact">Contact </Link>
                    </p>
                </div>
                <div className="flex space-x-8 items-center gap-10 ">
                    <img className='w-16 h-16' src="https://pngimg.com/d/google_PNG19644.png" alt="" />
                    <p> Login </p>
                </div>
            </div>
        </>
    )
}

export default App 