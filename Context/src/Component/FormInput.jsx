import React, { useState, useContext } from "react";
import Mycontext from "./Mycontext";

const FormInput = () => {
    const { handleAdd } = useContext(Mycontext);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        handleAdd({ name, email, password });
        setName("");
        setEmail("");
        setPassword("");
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                Name: <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
                <br />
                Email: <input type="text" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <br />
                Password: <input type="text" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default FormInput