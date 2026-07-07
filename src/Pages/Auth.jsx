import React, { useState } from 'react'
import { CiUser } from 'react-icons/ci'
import { Link, useNavigate } from 'react-router-dom'
import { googleAuthAPI, loginAPI, registerAPI } from '../services/allAPI'
import { Bounce, toast, ToastContainer } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode'

function Auth({ register }) {
  const navigate = useNavigate()
  const [userDetails, setUserDetails] = useState({
    email: "",
    password: "",
    username: ""
  })
  const handleRegister = async () => {
    console.log(userDetails)
    const { username, password, email } = userDetails
    if (!username || !email || !password) {
      alert('Fill all the fields')
    }
    else {
      try {
        const response = await registerAPI({ username, password, email })
        console.log(response)
        if (response.status == 200) {
          toast.success(response.data.Message, {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
          setTimeout(() => {
            navigate('/login')
          }, 2500)
        }
        else if (response.status == 201) {
          toast.warn(response.data.Message, {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
        }
        else {
          toast.error('Invalid Operation...', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
        }
      } catch (err) {
        console.log(err)
      }
    }
  }
  const handleLogin = async () => {
    const { username, password } = userDetails
    if (!username || !password) {
      alert("Fill all the fields")
    }
    else {
      try {
        const response = await loginAPI({ username, password })
        console.log(response)
        if (response.status == 200) {
          toast.success(response.data.Message, {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
          setTimeout(() => {
            if(response.data.existingUser.role=="Admin"){
              navigate('/admin-home')
            }else{
              navigate('/')
            }
          }, 2500)
          sessionStorage.setItem('token', response.data.token)
          sessionStorage.setItem('user', JSON.stringify(response.data.existingUser))
        }
        else if (response.status == 201) {
          toast.warn(response.data.Message, {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
        }
        else {
          toast.error(response.response.data.Message, {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
        }
      } catch (err) {
        console.log(err)
      }
    }
  }

  const handleGoogleAuth = async (credentialResponse) => {
    const token = credentialResponse.credential
    const decode = jwtDecode(token)
    console.log(decode)
    try {
      const response = await googleAuthAPI({
        username: decode.name,
        email: decode.email,
        password: 'Google Password',
        profile: decode.picture
      })
      console.log(response)
      if (response.status == 200) {
        sessionStorage.setItem('token', response.data.token)
        sessionStorage.setItem('user', JSON.stringify(response.data.existingUser))
        navigate('/')
      }
    } catch (err) {
      console.log("error" + err)
    }
  }

  return (
    <div>
      <div className="w-full min-h-screen flex justify-center items-center flex-col bg-[url(https://img.freepik.com/free-photo/open-book-more-books_23-2148213810.jpg?t=st=1721778194~exp=1721781794~hmac=ccb27007259d20e3b0ac7ba53bfb8abba03070caa5b56b85535d3cbc7e9a87f9&w=1060)] bg-cover bg-center">
        <div className="p-10">
          <h1 className='text-3xl font-bold text-center text-white'>Book Store</h1>
          <div style={{ width: "400px" }} className="bg-black text-white p-5 flex flex-col justify-center items-center my-5">
            <div className="border mb-5 flex justify-center items-center" style={{ width: "100px", height: "100px", borderRadius: "50%" }}>
              <CiUser className='text-3xl' />
            </div>
            <h1 className='text-2xl'>{register ? "Register" : "Login"}</h1>
            <form className='my-5 w-full'>
              <input onChange={e => setUserDetails({ ...userDetails, username: e.target.value })} placeholder='Username' type="text" className='bg-white p-3 w-full rounded placeholder-gray-500 my-5 text-black' />
              {
                register &&
                <input onChange={e => setUserDetails({ ...userDetails, email: e.target.value })} placeholder='Email ID' type="text" className='bg-white w-full rounded placeholder-gray-500 mb-5 text-black p-3' />
              }
              <div className="flex items-center">
                <input onChange={e => setUserDetails({ ...userDetails, password: e.target.value })} placeholder='Password' type="password" className='bg-white w-full rounded placeholder-gray-500 mb-5 text-black p-3' />
              </div>
              <div className="flex justify-between mb-5">
                <p className='text-xs text-orange-300'>Never share your password with others</p>
                <button className='text-xs underline'>Forgot Password</button>
              </div>
              <div className="text-center">
                {
                  register ?
                    <div>
                      <button onClick={handleRegister} type='button' className='bg-green-700 p-2 w-full rounded mb-5'>Register</button>
                      <GoogleLogin
                        onSuccess={credentialResponse => {
                          console.log(credentialResponse);
                          handleGoogleAuth(credentialResponse)
                        }}
                        onError={() => {
                          console.log('Login Failed');
                        }}
                      />
                    </div>
                    :
                    <div>
                      <button onClick={handleLogin} type='button' className='bg-green-700 p-2 w-full rounded mb-5'>Login</button>                      <GoogleLogin
                        onSuccess={credentialResponse => {
                          console.log(credentialResponse);
                        }}
                        onError={() => {
                          console.log('Login Failed');
                        }}
                      />
                    </div>
                }
              </div>
              <div className="my-5 text-center">
                {
                  register ?
                    <p className='text-blue-600'>Are you already a user? <Link to={'/login'} className='underline ms-5'>Login</Link></p>
                    :
                    <p className='text-blue-600'>Are you a new user? <Link to={'/register'} className='underline ms-5'>Register</Link></p>
                }
              </div>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </div>
  )
}

export default Auth
