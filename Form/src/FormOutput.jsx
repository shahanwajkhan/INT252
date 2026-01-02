import React, { useContext } from 'react'
import MyContext from './assets/MyContext'

const FormOutput = () => {
     let {data , deleteData} = useContext(MyContext)

    const onDelete = (index) => {
        if (typeof deleteData === 'function') {
            deleteData(index);
        }
    };

    return (
        <>
            {data.map((value, index) => (
                <div key={index} className='bg-white p-5 border'>
                    <div className='bg-amber-900 text-white text-3xl p-3 flex justify-evenly items center'>
                        <span className=''>{index + 1}</span>
                        <span className=''>{value.name}</span>
                        <span className=''>{value.regNo}</span>
                        <span className=''>{value.cgpa}</span>
                        <button onClick={() => onDelete(index)} className='bg-red-500 p-2 rounded'>Delete</button>

                    </div>

                </div>
            ))}
        </>

    );
};

export default FormOutput