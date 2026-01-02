import React from 'react'

const Card = ({data}) => {
    return (
        <div className="border p-3 text-center text-2xl m-4 rounded-2xl shadow-lg ">
            
            <div>
                <img src={data.url} />
                <h1>{data.Title}</h1>
                <p>{data.Description}</p>
                <div>
                    {/* <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsrCE3-HKZnIZpX1gWg8W2C4p5AU8i-vtr7Q&s" className='w-60 rounded mx-auto' /> */}
                </div>
                {/* <h1>Card 1</h1>
                <p>Card description</p> */}
            </div>
        </div>
    )
}

export default Card