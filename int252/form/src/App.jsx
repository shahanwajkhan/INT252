import React, { useState } from 'react';
import Form from './components/Form';
import MyContext from './components/MyContext';

const App = () => {
  const [data, setData] = useState([]);

  // Add new record
  const handleAdd = (newData) => {
    setData(prev => [...prev, newData]);
  };

  // Delete record
  const handleDelete = (index) => {
    setData(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <MyContext.Provider value={{ data, handleAdd, handleDelete }}>
      <Form />
    </MyContext.Provider>
  );
};

export default App;
