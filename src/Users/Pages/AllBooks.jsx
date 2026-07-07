import React, { useContext, useEffect, useState } from 'react'
import Header from '../Components/Header'
import { FaBarsProgress } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import { getAllBookAPI } from '../../services/allAPI'
import { SearchContext } from '../../Context/SearchContextShare'

function AllBooks() {
  const[token,setToken]=useState("")
  const [allBooks,setAllBooks]=useState([])
  const[uniqueCat,setUniqueCat]=useState([])
  const[dummyBooks,setDummyBooks]=useState([])
  const{searchKey,setSearchKey}=useContext(SearchContext)
  const handleSearch=()=>{
    console.log(searchKey)
  }

  const handleFilter=(itemfromthere)=>{
    setAllBooks(dummyBooks.filter(item=>item.category==itemfromthere))
  }

  const unique =()=>{
    let Category = [];
    dummyBooks.forEach(book=>{
      if(!Category.includes(book.category)){
        Category.push(book.category)
      }
    })
     setUniqueCat(Category)
  }

  const getAllBooks=async(searchKey)=>{
    try{
      const reqHeader={'Authorization':`Bearer ${token}`}
      const response=await getAllBookAPI(searchKey,reqHeader)
      console.log(response)
      setAllBooks(response.data.books)
      setDummyBooks(response.data.books)
    }catch(err){
      console.log("Error",err)
    }
  }
  useEffect(()=>{
    setToken(sessionStorage.getItem('token'))
  },[])  
  useEffect(()=>{
    if(token){
    getAllBooks(searchKey)
    }
  },[token,searchKey])
  useEffect(()=>{
    if(allBooks){
    unique()
    }
  },[allBooks])
  return (
    <div>
      <Header/>
      {token?<div>
        <div className="flex justify-center items-center flex-col my-5">
        <h1 className='text-3xl font-bold my-5'>Collections</h1>
          <div className="flex my-5">
            <input onChange={(e)=>setSearchKey(e.target.value)} type="text" className='p-2 border border-gray-200 text-black w-100 placeholder-gray-600' placeholder='Search By Title'/>
            <button className='bg-blue-900 text-white p-2' onClick={handleSearch}>Search</button>
          </div>
      </div>

      {/* grid */}
      <div className="md:grid grid-cols-4 md:px-20 p-5 mb-10">
        {/* Filter */}
        <div className="col-span-1">
          <div className="flex justify-between">
            <h1 className='text-2xl font-semibold'>Filter</h1>
            <button className='text-2xl md:hidden'><FaBarsProgress/></button>
          </div>
          <div className="md:block hidden">
            {uniqueCat?.length>0?uniqueCat?.map(item=>(
              <div className="mt-3">
              <input name='filter' type="radio" onClick={()=>handleFilter(item)} />
              <label for="filter" className="ms-3">
                {item}
              </label>
            </div>
            ))
            :"No Categories"
            }
            <div className="mt-3">
              <input name='filter' type="radio" onClick={()=>getAllBooks()} />
              <label for="filter" className="ms-3">
                No-Filter
              </label>
            </div>
          </div>
        </div>
        {/* Books */}
        <div className="col-span-3">
          <div className="md:grid grid-cols-4 mt-5 md:mt-0">
            {
              allBooks.length>0?allBooks.map((item,key)=>(
                <div className="shadow rounded p-3 mx-4 my-3">
              <img src={item.imageUrl} alt="book" width={'100%'} height={'300px'}/>
              <div className="flex flex-col justify-center items-center mt-4">
                <p className='text-blue-700 font-bold text-lg'>{item.author}</p>
                <p>{item.title}</p>
                <Link to={`/view/${item._id}`} className='bg-blue-800 p-2 text-white'>View Book</Link>
              </div>
            </div>
              )):"Error in getting the books"
            }
          </div>
        </div>
      </div>
      </div>:
      <div className="flex-1 min-h-150 w-full flex items-center justify-center">
  <div className="text-center">
    <p className="font-bold py-5 text-3xl">Please Login...</p>

    <Link to="/login">
      <button className="bg-black rounded text-amber-300 px-3 py-2 text-3xl hover:bg-gray-800">
        Login
      </button>
    </Link>
  </div>
</div>}
      
    </div>
  )
}

export default AllBooks
