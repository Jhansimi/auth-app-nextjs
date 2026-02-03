"use client";
import Link from 'next/link';
import React from 'react';
import { useRouter } from 'next/navigation';
import {axios} from "axios"

const SignupPage = () => {

    const [user,setUser]=React.useState({
        email:"",
        password:"",
        username:""
    })

    const onSignup=async()=>{

    }
  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1>Signup</h1>
     <hr/>
     <label htmlFor='username'>
      username
      </label>
     
      <input type="text"
      id="username"
      className='w-full p-2 border border-gray-300
      rounded-lg mb-4 focus:outline-none focus:border-gray-600'
      value={user.username}
      onChange={(e)=>setUser({...user, username:e.target.value})}
      placeholder="username"
      />

       <label htmlFor='email'>
      Email
      </label>
      <input type="text"
      id="email"
      className='p-2 border border-gray-300
      rounded-lg mb-4 focus:outline-none focus:border-gray-600'
      value={user.email}
      onChange={(e)=>setUser({...user, email:e.target.value})}
      placeholder="username"
      />

       <label htmlFor='password'>
      password
      </label>
      <input type="password"
      id="password"
      className='p-2 border border-gray-300
      rounded-lg mb-4 focus:outline-none focus:border-gray-600'
      value={user.password}
      onChange={(e)=>setUser({...user, password:e.target.value})}
      placeholder="username"
      />
      <button onClick={onSignup} className='p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600'>Signup here</button>
      <Link href="/login">visit login page</Link>

    </div>
  );
}

export default SignupPage;
