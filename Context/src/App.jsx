import React, { useState } from "react";
import Mycontext from "./Component/Mycontext";
import Form from "./Component/Form";

const App = () => {
  let [data, setData] = useState([])
  function handleAdd(newData) {
    setData([...data, newData])
  }
  function handleDelete() {

  }
  return (
    <>
      <Mycontext.Provider value={{ handleAdd, data, handleDelete }}>
        <Form />
      </Mycontext.Provider>
    </>
  )
}

export default App