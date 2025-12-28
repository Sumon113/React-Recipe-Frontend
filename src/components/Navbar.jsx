import React, { useEffect, useState } from 'react'
import Model from './Model';
import InputForm from './inputForm';
import { NavLink } from 'react-router';


const Navbar = () => {
  const [isOpen, setIsopen] = useState(false);
  const token = localStorage.getItem("token");
  const loginData = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : {};
  const [isLogin,setIsLogin] = useState(token ? false : true);

  useEffect(()=>{
    setIsLogin(token ? false : true)
  },[token])

  const checkLogin = ()=>{
    if(token){
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIsLogin(false)
    } else {
      setIsopen(true)
    }
  }
  return (
    <>
    <header>
        <h2>Food Blog</h2>
        <h3>({!isLogin ? loginData.email : ''})</h3>
        <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li onClick={()=>isLogin && setIsopen(true)}><NavLink to={ !isLogin ? "/myRecipe" : "/" }>My Recipe</NavLink></li>
            <li onClick={()=>isLogin && setIsopen(true)}><NavLink to={ !isLogin ? "/FavRecipe" : "/" }>Favourites</NavLink></li>
            <li onClick={checkLogin}>{isLogin ? "Login" : "logout"} </li>
        </ul>
    </header>
    {isOpen && <Model
   onClose={()=>setIsopen(false)}><InputForm setIsOpen={()=>setIsopen(false)} /></Model>}
    </>
  )
}

export default Navbar
