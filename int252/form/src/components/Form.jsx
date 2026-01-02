import React, { useState } from 'react';
import Forminput from './Forminput';
import Formoutput from './Formoutput';
import MyContext from './MyContext';

const Form = () => {
  const [data, setData] = useState([]);

  // Add new record
  const handleAdd = (newData) => {
    setData(prevData => [...prevData, newData]);
  };

  // Delete record
  const handleDelete = (index) => {
    const updatedData = data.filter((_, i) => i !== index);
    setData(updatedData);
  };

  return (
    <MyContext.Provider value={{ data, handleAdd, handleDelete }}>
      <div>
        <Forminput />
        <Formoutput />
      </div>
    </MyContext.Provider>
  );
};

export default Form;
