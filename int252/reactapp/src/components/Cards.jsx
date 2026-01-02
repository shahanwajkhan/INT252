import React from 'react'
import Card from './Card.jsx'

const Cards = () => {
  return (
    <div className='grid grid-cols-4 gap-4 p-4'>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
    </div>
  )
}

export default Cards