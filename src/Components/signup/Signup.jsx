import React from 'react'
import { CiLock, CiMail } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';
const Signup = () => {
  const navigate= useNavigate();
  return (
    <div className='flex flex-col items-center'>
      <div className='  max-w-110 max-h-194 text-white text-center flex flex-col items-center '>
        <h1 className='text-[32px] font-medium'>
          Sentinel
        </h1>
        <div className='max-w-70 mb-10'>
          <p className='font-medium '>
            Create your Account to access your professional workspace.
          </p>
        </div>
        <form className='bg-[#283044]/25 flex flex-col text-left min-w-110 p-10 rounded-2xl'>

        <label>FullName</label>
          <div className="relative w-full mb-6">
            <CiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

            <input
              type="text"
              placeholder="Jhon doe"
              className="w-full bg-[#060E20] h-10 rounded-[5px] pl-10 pr-4 mt-2"
            />
            </div>
          <label>Email Address</label>
          <div className="relative w-full mb-6">
            <CiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

            <input
              type="text"
              placeholder="name@gmail.com"
              className="w-full bg-[#060E20] h-10 rounded-[5px] pl-10 pr-4 mt-2"
            />
          </div>
          <label>Password</label>
          <div className='relative w-full mb-6'>
          <CiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
          <input type='text' placeholder='Password@123' className='bg-[#060E20] w-full h-10 rounded-[5px] pl-10 pr-4 mt-2'></input>
          </div>
          <div className='flex justify-between mb-6'>
          <div className='flex gap-3'>
          <input type='checkbox' placeholder='Remember me' className='bg-[#060E20] border-none h-5 w-5' />
          <label>Remember me</label>
          </div>
          <p onClick={()=>navigate("/Forgot")} className='text-[#C0C1FF] cursor-pointer'>Forgot password?</p>
          </div>
          <button  className='bg-[#8083FF] text-[#0D0096] w-89 h-14 rounded-[5px] mb-6'>Sign Up</button>
          <p>Already have an account?</p>
          <br/>
          <div>
            <button onClick={()=>navigate("/Signup")} className='bg-[#8083FF] text-[#0D0096] w-89 h-14 rounded-[5px] mb-6'>Sing In</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup