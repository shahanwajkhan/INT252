import {useEffect, useState} from "react"

const Counter = () => {
    let [count, setcount] = useState(0)
    useEffect(() => {
        console.log("good morning")
    }, {count})
    return (
      
      <div>
          <button onClick={()=>setcount(count+1)}>+</button>
          <p>{count}</p>
          <button onClick={() => setcount(count-1)}>-</button>
    </div>
  )
}

export default Counter