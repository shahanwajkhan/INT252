// import React, { useState } from 'react'
// import Form from './Form'
// import MyContext from './assets/MyContext'
// const App = () => {
//   let [data, setData] = useState([])
//   function handleAdd(e) {
//     setData(old => [e, ...old])
//   }
//   function handleDelete(e) {
//     setData((data) => data.filter((value, index) => e !== index))
//   }
//   return (
//     <div>
//       <MyContext.Provider value={{ handleAdd, handleDelete, data }}>
//         <Form />
//       </MyContext.Provider>

//     </div>
//   )
// }

// export default App
import React, { useReducer } from 'react'
import Form from './Form'
import Mycontext from './assets/MyContext'
import Counter from './assets/Counter';

//Reducer function
const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      return [action.payload, ...state];
    case 'DELETE':
      return state.filter((__, index) => action.payload !== index)
    default:
      return state;
  }
}
const App = () => {

  const [data, dispatch] = useReducer(reducer, [])

  function addData(item) {
    dispatch({ type: 'ADD', payload: item });
  }

  function deleteData(index) {
    dispatch({ type: 'DELETE', payload: index });
  }

  return (
    <div>
      <Mycontext.Provider value={{ addData, deleteData, data }}>
        <Form newhandleAdd={addData} />
        <Counter/>
      </Mycontext.Provider>
    </div>
  )
}

export default App
