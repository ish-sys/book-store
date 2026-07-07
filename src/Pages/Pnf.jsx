import React from 'react'
import { useNavigate } from 'react-router-dom'

function Pnf() {
  const navigate=useNavigate()
  const backHome=()=>{
    navigate('/')
  }
  return (
    <div>
      <div className='min-h-screen w-full flex justify-center items-center flex-col'>
        <img src="https://webytag.com/wp-content/uploads/2024/07/c19fc414b5c17a9e286bd53c5ab19e7c.gif" alt="pnf" />
        <p>Oh No!</p>
        <h3 className='text-2xl font-semi-bold'>Looks like you are lost</h3>
        <p>The page you are looking for is not available</p>
        <button onClick={backHome} className='bg-black px-3 py-2 text-white my-5'>Home</button>
      </div>
    </div>
  )
}

export default Pnf
