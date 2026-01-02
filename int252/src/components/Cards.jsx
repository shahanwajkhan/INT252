import React from 'react'
import Card from './Card'

const Cards = ({props}) => {
    return (
        <div className='grid grid-cols-3 gap-4 p-4 ' >
            <Card data={ props[0]} />
            <Card data={ props[1]} />
            <Card data={ props[2]} />
        </div>
    )
}

export default Cards;