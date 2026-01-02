import React, { useState } from 'react'

const Shahanwaj = () => {
    let [name, setName] = useState('');
    let [email, setEmail] = useState('');
    let [password, setPassword] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(name, email, password);
        setName('');
        setEmail('');
        setPassword('');
        alert('Form submitted successfully');
        
    }
    return (
        <div>
            <form onSubmit={handleSubmit} action="">
                <input onChange={(e) => setName(e.target.value)} type="text" placeholder='Enter your name' />
                <input onChange={(e) => setEmail(e.target.value)} type="email" placeholder='Enter your email' />
                <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder='Enter your password' />
                <button onSubmit={handleSubmit}  type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Shahanwaj 