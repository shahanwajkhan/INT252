import React, { useContext } from 'react';
import MyContext from './MyContext';

const Formoutput = () => {
  const { data, handleDelete } = useContext(MyContext);

  return (
    <>
      {data.map((value, index) => (
        <div
          key={index}
          className="bg-gray-200 text-black text-xl p-3 rounded-lg mb-4"
        >
          <div className="flex justify-between px-4 bg-amber-700 rounded-lg text-white items-center py-2">

            <span className="font-bold">
              {index + 1}.
            </span>

            <span>{value.name}</span>
            <span>{value.reg}</span>
            <span>{value.cgpa}</span>

            <button
              onClick={() => handleDelete(index)}
              className="border-2 border-black px-2 py-1 rounded-lg bg-red-500 hover:bg-red-600"
            >
              Delete
            </button>

          </div>
        </div>
      ))}
    </>
  );
};

export default Formoutput;
