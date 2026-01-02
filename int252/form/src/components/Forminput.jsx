import React, { useRef, useContext } from 'react';
import MyContext from './MyContext';

const Forminput = () => {
  const { handleAdd } = useContext(MyContext);

  const inputName = useRef(null);
  const inputReg = useRef(null);
  const inputCgpa = useRef(null);

  function handleClick() {
    const inputData = {
      name: inputName.current.value,
      reg: inputReg.current.value,
      cgpa: inputCgpa.current.value
    };

    handleAdd(inputData);

    // Clear inputs
    inputName.current.value = "";
    inputReg.current.value = "";
    inputCgpa.current.value = "";
  }

  return (
    <div className="max-w-md mx-auto bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 rounded-2xl shadow-2xl space-y-4">

      <h2 className="text-2xl font-semibold text-center tracking-wide">
        Student Details
      </h2>

      <div className="flex flex-col gap-4">
        <input
          type="text"
          ref={inputName}
          className="px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 transition duration-300"
          placeholder="Enter the name"
        />

        <input
          type="text"
          ref={inputReg}
          className="px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-400 transition duration-300"
          placeholder="Enter the reg. no"
        />

        <input
          type="text"
          ref={inputCgpa}
          className="px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400 transition duration-300"
          placeholder="Enter the CGPA"
        />
      </div>

      <button
        onClick={handleClick}
        className="w-full mt-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all duration-300 font-semibold shadow-lg"
      >
        Add Student
      </button>
    </div>
  );
};

export default Forminput;
