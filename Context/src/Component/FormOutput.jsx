import React, { useContext } from "react";
import Mycontext from "./Mycontext";

const FormOutput = () => {
    const { data } = useContext(Mycontext);
    return (
        <>
            <div>
                {data.map((item, index) => {
                    return (
                        <div key={index}>
                            <h3>Name: {item.name}</h3>
                            <h3>Email: {item.email}</h3>
                            <h3>Password: {item.password}</h3>
                            <hr />
                        </div>
                    )
                })}
            </div>
        </>
    )
}

export default FormOutput;