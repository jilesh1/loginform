import React, { useActionState, useState } from 'react'

export default function AuthForm() {
     const [isLogin, serIsLogin]=useState(true);
  return (
    <div className='container'>

        <div className='form-container'>
                <div className='form-toggle'>
                    <button className={isLogin ? 'active' : ""} onClick={()=>serIsLogin(true)}>Login</button>
                    <button className={!isLogin ? 'active' : ""}onClick={()=>serIsLogin(false)}>SignUp</button>
                </div>
                {isLogin ? <>
                <div className='form'>
                    <h2>Login Form</h2>
                    <input type='text' placeholder='Email'></input>
                    <input type='password' placeholder='Password'></input>
                    <a href='#'>Forgot Password</a>
                    <button>Login</button>
                    <p>Not a Member? <a href='#' onClick={()=>serIsLogin(false)}>SignUp</a></p>
                </div>
                
                </>: <>
                  <div className='form'>
                    <h2>SignUp Form</h2>
                    <input type='text' placeholder='Email'></input>
                    <input type='password' placeholder='Password'></input>
                    <input type='password' placeholder='Confirm Password'></input>
                   
                    <button>SignUp</button>
                    <p>Alerdy a Member? <a href='#' onClick={()=>serIsLogin(true)}>Login</a></p>
                </div>
                
                
                </>
                
                }
        </div>
    </div>
  )
}
 