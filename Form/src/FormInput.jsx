import React from 'react'
import {useRef , useContext} from 'react'
import MyContext from './assets/MyContext'

const FormInput = () => {
 let {addData} = useContext(MyContext)
  let inputName = useRef()
  let inputRegNo = useRef()
  let inputCgpa = useRef()

 
  
  function handleClick() {
    let newData = {
      name: inputName.current.value,
      regNo: inputRegNo.current.value,
      cgpa: inputCgpa.current.value
      }
        addData(newData)
      inputName.current.value = " ";
      inputRegNo.current.value = " ";
      inputCgpa.current.value = " ";
    }
  return (
      <div className='bg-amber-700 text-white text-3xl p-3 text-center space-x-8 border-black'>
      <input ref={inputName} className='p-3 bg-blue' type="text" placeholder='Enter the Name' />
      <input ref={inputRegNo} className='p-3 bg-blue' type="text" placeholder='Enter the RegNo' />
      <input ref={inputCgpa} className='p-3 bg-blue' type="text" placeholder='Enter the Cgpa' />
          <button onClick={handleClick} className='border p-4 rounded bg-slate-700'>Click to Add</button>
    </div>
  )
}

export default FormInput