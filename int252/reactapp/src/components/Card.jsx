import React from 'react'

const Card = () => {

  return (
    <div className='text-center text-2xl border rounded-xl p-4 bg-gray-200'>
        <div>
            <img src="https://images.shiksha.com/mediadata/images/articles/1655635763phpVQHm5C.jpeg " 
            alt="" className='w-50 border rounded-xl mx-auto'/>
        </div>
        <div>
            <h1>card heading</h1>
            <p>card description</p>
        </div>
    </div>
  )
}

export default Card