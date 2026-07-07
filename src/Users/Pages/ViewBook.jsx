import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { FaEye } from 'react-icons/fa'
import { Link, useParams } from 'react-router-dom'
import { IoChevronBack } from 'react-icons/io5'
import {Modal, ModalBody, ModalHeader } from "flowbite-react";
import { CiCamera } from 'react-icons/ci'
import { getABookAPI, makePaymentAPI } from '../../services/allAPI'
import {loadStripe} from '@stripe/stripe-js';

function ViewBook() {
  const [token,setToken]=useState("")
  const[aBook,setABook]=useState([])
  const {id}=useParams()
  const getABook=async()=>{
    try{
    const reqHeader={'Authorization':`Bearer ${token}`}
    const response=await getABookAPI(id,reqHeader)
    setABook(response.data.ABook)
    console.log(response)
    }catch(err){
      console.log("Error",err)
    }
  }

  const handlePayment=async()=>{
    console.log(aBook)
    // Key from stripe
    const stripe = await loadStripe('pk_test_51Togwc0KvHZmdQNbWVdXFCEA7zIPZsxj88ko1XKfGTHdpjCzm2XMgrD9eWxH1HfFXW8zZIYwnRwDSHnQLQKbj0OG00mjW5fTiR');
    console.log(stripe)
    const reqHeader={'Authorization':`Bearer ${token}`}
    const reqBody={
      bookDetails:aBook
    }
    try{
      const response=await makePaymentAPI(reqBody,reqHeader)
      console.log(response)
      window.location.href=response.data.url
    }catch(err){
      console.log("error",err)
    }
  }

  useEffect(()=>{
    setToken(sessionStorage.getItem('token'))
  })
  useEffect(()=>{
    if(token){
      getABook()
    }
  },[token])
  const [openModal, setOpenModal] = useState(false);
  return (
    <div>
      <Header />
      <div className="md:m-10 m-5">
        <div className="border p-5 shadow border-gray-200">
          <div className="md:grid grid-cols-4 gap-x-10">
            <div className="col-span-1">
              <img src={aBook.imageUrl} alt="book" className='w-full' />
            </div>
            <div className="col-span-3">
              <div className="flex justify-between mt-5 md:mt-0">
                <h1 className='text-xl font-bold'>{aBook.title}</h1>
                <button className='text-gray-400' onClick={() => setOpenModal(true)}><FaEye /></button>
              </div>
              <p className='my-3 text-blue-700'>{aBook.author}</p>
              <div className="md:grid grid-cols-3 gap-5 my-10">
                <p className='font-bold'>Publisher:{aBook.publisher}</p>
                <p className='font-bold'>Language:{aBook.language}</p>
                <p className='font-bold'>No.of pages: {aBook.noofpages}</p>
                <p className='font-bold'>Seller Mail:{aBook.userMail}</p>
                <p className='font-bold'>Real Price:${aBook.price}</p>
                <p className='font-bold'>ISBN:{aBook.isbn}</p>
                <p className='font-bold'>Category:{aBook.category}</p>
              </div>
              <div className="md:my-10 my-4">
                <p className='font-bold text-lg'>{aBook.abstract}</p>
              </div>
              <div className="flex justify-end">
                <Link to={'/all-books'} className='bg-blue-900 text-white p-2 rounded'><IoChevronBack /></Link>
                <button type='button' className='bg-green-900 text-white p-2 ms-5 rounded' onClick={handlePayment}>Buy ${aBook.dprice}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal */}
      <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Book Details</ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            <div className="flex">
              <p className='text-blue-600'>
                <CiCamera className='me-2'/>
                Camera click of the book from the hand of seller
              </p>
            </div>
            <div className="md:flex flex-wrap my-4 overflow-y-auto">
              {/* Duplicate Images */}
              {aBook?.uploadedImages?.length>0?aBook?.uploadedImages?.map(item=>(<img width={'250px'} height={'250px'} className='mx-2 md:mb-0 mb-2' src={item} alt="book images" />)):"No Preview"}
            </div>
          </div>
        </ModalBody>
      </Modal>
    </div>
  )
}

export default ViewBook
