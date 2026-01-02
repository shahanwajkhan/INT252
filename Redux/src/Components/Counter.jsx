import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from './CounterSlice'

const Counter = () => {
    const value = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()
    return (
        <>
            <div>
                <h1>{value}</h1>
                <button onClick={() => dispatch(increment())}>Increment</button>
                <button onClick={() => dispatch(decrement())}>Decrement</button>
                <button onClick={() => dispatch(reset())}>Reset</button>
            </div>

        </>
    )
}

export default Counter
