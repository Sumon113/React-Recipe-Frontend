import React, { useState } from 'react'

const InputForm = ({setIsOpen}) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSignUp, setIsSignUp] = useState(false);
    const handleOnSubmit = async(e)=>{
        e.preventDefault();
        let endPoint = isSignUp ? "signUp" : "login";
        let response = await fetch(`http://localhost:3000/${endPoint}`,{
            method:'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        })
        response = await response.json();
        console.log(response)
        if(response){
            localStorage.setItem("token",response.token);
            localStorage.setItem("user",JSON.stringify(response.user));
            setIsOpen();
        }
    }
    return (
        <>
        <form className='form' onSubmit={handleOnSubmit}>
            <div className='form-control'>
                <label>Email</label>
                <input type='email' className='input' onChange={(e)=>setEmail(e.target.value)} required placeholder='Enter Email'/>
            </div>
            <div className='form-control'>
                <label>Password</label>
                <input type='password' className='input' onChange={(e)=>setPassword(e.target.value)} required placeholder='Enter Password'/>
            </div>
            <button type='submit'>{isSignUp ? "Sign Up" : "Login"}</button><br/>
            <p onClick={()=>setIsSignUp(!isSignUp)}>{isSignUp ? "Already have an account" : "Create new account?"}</p>
        </form>
        </>
    )
}

export default InputForm
