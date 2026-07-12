import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Home from "../Components/Home";

const Login = () => {
 let [email,setemail]= useState('')
 console.log(email)
 let [password,setpassword]= useState('')

 const navigate=useNavigate()
 const handleSubmit=(e)=>{
  e.preventDefault()
 
  navigate('/home')

 
 }



  return (
    <div className="w-full h-screen flex justify-center items-center bg-slate-100 px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 p-8 transition-all duration-300 hover:shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-slate-700 tracking-wide">
            Welcome Back 👋
          </h1>
          <p className="text-lg text-gray-500 tracking-[5px]">
            Login to continue
          </p>
        </div>

        <form action="" onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-700">
              Email Address
            </label>

            <input
            value={email}
            onChange={(e)=>setemail(e.target.value)}
              type="email"
              placeholder="enter email"
              className="w-full outline-none border border-slate-200 px-4 py-2 rounded-xl text-slate-800 placeholder-slate-400"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-700">
              Password
            </label>
            <input
            value={password}
            onChange={(e)=>setpassword(e.target.value)}
              type="password"
              placeholder="enter email"
              className="w-full outline-none border border-slate-200 px-4 py-2 rounded-xl text-slate-800 placeholder-slate-400"
              required
            />
          </div>

          <button
            type="submit"
        
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-lg active:scale-[0.98] transition-all duration-200"
          >
            Sign in
          </button>

          <h4 className="text-slate-600 text-center text-sm mt-8">
            Don't have an account?{" "}
            <span className="font-semibold text-indigo-600 cursor-pointer hover:text-indigo-500 transition-colors">
              sign up
            </span>
          </h4>
        </form>
      </div>
    </div>
  );
};

export default Login;
