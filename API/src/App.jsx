import axios from 'axios';
import React, { useState, useEffect, useCallback, useMemo } from 'react'

const App = () => {
  let [inputName, setInputName] = useState("");
  let [inputEmail, setInputEmail] = useState("");
  let [inputNumber, setInputNumber] = useState("");
  let [inputPassword, setInputPassword] = useState("");
  let [fetchData, setfetchData] = useState([]);
  let [editId, setEditId] = useState(null);
  let [search, setSearch] = useState("");
  let [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    axios.get("https://69390a87c8d59937aa063eab.mockapi.io/Example").then((res) => setfetchData(res.data))
  }, []);

  let onSubmit = (e) => {
    e.preventDefault();
    // if(!inputName ){
    //   alert("error in input field")
    // }else if(!inputEmail || !inputEmail.includes("@")){
    //   alert("Email is required")
    // }else if(!inputNumber || inputNumber.length !=10){
    //   alert("enter valid number")
    // }else if(!inputPassword ){
    //   alert("Check your password")
    // }else{
    //   alert("Form submitted successfully")
    // }
    let data = {
      name: inputName,
      email: inputEmail,
      number: inputNumber,
      password: inputPassword
    }
    if (editId) {
      axios.put(`https://69390a87c8d59937aa063eab.mockapi.io/Example/${editId}`, data).then((res) => {
        setfetchData(fetchData.map(val => val.id == editId ? res.data : val));
        setEditId(null);
        setInputName("");
        setInputEmail("");
        setInputNumber("");
        setInputPassword("");
        alert("Data updated successfully");
      })
    } else {
      axios.post("https://69390a87c8d59937aa063eab.mockapi.io/Example", data).then((res) => {
        console.log(res.data);
        setfetchData([...fetchData, res.data]);
        setInputName("");
        setInputEmail("");
        setInputNumber("");
        setInputPassword("");
      })
    }
  }

  // let handleDelete = (id) => {
  //   axios.delete(`https://69390a87c8d59937aa063eab.mockapi.io/Example/${id}`).then(() => {
  //     setfetchData(fetchData.filter(val => val.id != id));

  //   })
  // }
  let handleDelete = useCallback((id) => {
    axios.delete(`https://69390a87c8d59937aa063eab.mockapi.io/Example/${id}`).then(ishu => {
      setfetchData(fetchData.filter(val => val.id != id));
      alert("Data deleted successfully");
    })
  }, [fetchData])


  //ADDED useMemo: memoizes the mapped list so it only recreates when fetch data changes
  const renderedList = useMemo(() => {
    return fetchData.map((a, b) => (
      <div key={a.id} className='flex justify-evenly items-center p-2'>
        <p>{a.name}</p>
        <p>{a.email}</p>
        <p>{a.number}</p>
        <p>{a.password}</p>
        <div className='space-x-6'>
          <button className='bg-green-900 text-white p-2 border rounded-full'>Edit</button>
          <button onClick={() => handleDelete(a.id)} className='bg-red-900 text-white p-2 border rounded-full'>Delete</button>
        </div>
      </div>
    ))
  }, [fetchData, handleDelete])


  let handleEdit = (val) => {
    setEditId(val.id);
    setInputName(val.name);
    setInputEmail(val.email);
    setInputNumber(val.number);
    setInputPassword(val.password);
  }

  return (
    <div>
      <form onSubmit={(e) => { onSubmit(e) }} className='bg-amber-500 p-10 flex justify-center m-3 gap-10 text-black' action="">
        <input required type="text" onChange={(e) => { setInputName(e.target.value) }} value={inputName} placeholder='enter your name' className=' border p-2 m-2 rounded-xl ' />
        <input required type="email" onChange={(e) => { setInputEmail(e.target.value) }} value={inputEmail} placeholder='enter your email' className='border p-2 m-2 rounded-xl' />
        <input required type="tel" onChange={(e) => { setInputNumber(e.target.value) }} value={inputNumber} placeholder='enter your number' className='border p-2 m-2 rounded-xl' />
        <input required type="password" onChange={(e) => { setInputPassword(e.target.value) }} value={inputPassword} placeholder='enter your password' className='border p-2 m-2 rounded-xl' />
        <button className='border p-2 m-2 rounded-xl'>{editId ? "Update" : "Submit"}</button>
        <div className='border-l-2 border-black h-auto mx-2'></div>
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder='Click to Search' className='border p-2 m-2 rounded-xl bg-blue-500' />
        <button type="button" onClick={() => setSearchQuery(search)} className='border p-2 m-2 rounded-xl bg-blue-500'>Search</button>

      </form>

      <div>
        {inputName}<br />
        {inputEmail}<br />
        {inputNumber}<br />
        {inputPassword}<br />
      </div>
      <div className='p-10'>
        {fetchData.filter(val => val.name?.toLowerCase().includes(searchQuery.toLowerCase())).map((item) => (
          <div key={item.id} className=' bg-green-600 border p-2 m-2'>
            <p><strong>Name:</strong> {item.name}</p>
            <p><strong>Email:</strong> {item.email}</p>
            <p><strong>Number:</strong> {item.number}</p>
            <p><strong>Password:</strong> {item.password}</p>
            <p><strong>ID:</strong> {item.id}</p>
            <button onClick={() => handleEdit(item)} className='border p-2 m-2 bg-blue-400'>Edit</button>
            <button onClick={() => handleDelete(item.id)} className='border p-2 m-2 bg-red-400'>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App