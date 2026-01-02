//useCounter
import useCounter from "./Component/useCounter"



function App() {
    const {count, increment, decrement} = useCounter(10)
 
  return (
    <>
      <div >
        <p>Count: {count}</p>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
      </div>
       
    </>
  )
}

export default App
