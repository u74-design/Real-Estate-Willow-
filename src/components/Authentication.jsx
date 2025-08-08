import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Home from './Home';

const Authentication = () => {

  const [username , setusername] = useState("");
  const [password , setpassword] = useState("");
  const handlelogin = () => {
      if(!username || password.length < 6){
        return false;
      }
      else{
        return true;
      }
  } 
  const navigate = useNavigate();
  return (
    <div>
        <div className='h-100 w-100 border border-black ml-140  mt-35 rounded-2xl' >
            <p className='flex justify-center mt-20 -ml-32'>Username</p>
            <input type = 'search' 
            placeholder='Enter the userName' 
            className='h-10 w-50 border rounded-1xl flex justify-self-center'
            value = {username}
            onChange = {(e) => setusername(e.target.value)}
            ></input> 
            <p className='flex justify-center mt-5 ml-2'>Password(atleast 6 characters)</p>
            <input type = 'password' 
            placeholder='Enter the password' 
            className='h-10 w-50 border rounded-1xl flex justify-self-center'
            value = {password}
            onChange = {(e) => setpassword(e.target.value)}>
            </input>
            <button
                className="btn mt-10 h-10 w-20 border rounded-2xl border-blue-500 text-blue-900 font-bold
                hover:bg-blue-100 cursor-pointer  ml-38"
                onClick = {() => {
                  if(handlelogin()){
                    toast.success("Login Sucessfull!")
                    navigate("/Home" , {state: {username}});
                  }
                  else{
                    toast.error("Invalid Credentials")
                  }
                }}
                >
                Log in
              </button>
        </div>
    </div>
  )
}

export default Authentication
