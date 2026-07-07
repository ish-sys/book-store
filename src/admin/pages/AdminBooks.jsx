import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSIdebar from "../components/AdminSIdebar";
import { approvalAPI, getAllAdminBookAPI, getAllUsersAPI, rejectAPI } from "../../services/allAPI";
import { CheckCircle, XCircle } from "lucide-react";

function AdminBooks() {
  const [activeTab, setActiveTab] = useState("books");
  const[token,setToken]=useState("")
  const[allBooks,setAllBooks]=useState([])
  const[allUsers,setAllUsers]=useState([])
  const getAdminBooks=async()=>{
    const reqHeader={'Authorization':`Bearer ${token}`}
    try{
      const response= await getAllAdminBookAPI(reqHeader)
      console.log(response)
      if(response.status==200){
        setAllBooks(response.data.books)
      }
    }catch(err){
      console.log("Error",err)
    }
  }

  const getAllUsers=async()=>{
    const reqHeader={'Authorization':`Bearer ${token}`}
    try{
      const response= await getAllUsersAPI(reqHeader)
      console.log(response)
      if(response.status==200){
        setAllUsers(response.data.getUsers)
      }
    }catch(err){
      console.log("Error",err)
    }
  }

  const handleApproval=async(item)=>{
    const reqHeader={'Authorization':`Bearer ${token}`}    
   try{
     const response = await approvalAPI(item,reqHeader)
    console.log(response);
    setClickStatus(true)
    getAdminBooks()
   }
   catch(err){
    console.log("error",err);
   }
  }

  const handleReject=async(item)=>{
    const reqHeader={'Authorization':`Bearer ${token}`}    
   try{
     const response = await rejectAPI(item,reqHeader)
    console.log(response);
    setClickStatus(true)
    getAdminBooks()
   }
   catch(err){
    console.log("error",err);
   }
  }



  const [clickStatus,setClickStatus]=useState(false)

  useEffect(()=>{
    setToken(sessionStorage.getItem("token"))
  },[])

  useEffect(()=>{
    if(token){
      getAdminBooks()
    }
  },[token])

  useEffect(()=>{
    if(token){
      getAllUsers()
    }
  },[token])

  return (
    <>
      <AdminHeader />

      <div className="flex min-h-screen bg-gray-100">
        {/* Sidebar */}
        <AdminSIdebar />

        {/* Main Content */}
        <div className="flex-1 p-8">

          <h1 className="text-4xl font-bold text-center mb-8">
            Admin Books
          </h1>

          {/* Tabs */}
          <div className="flex justify-center mb-10">
            <div className="bg-white rounded-xl shadow-lg p-1 flex">

              <button
                onClick={() => setActiveTab("books")}
                className={`px-8 py-3 rounded-lg font-semibold transition ${
                  activeTab === "books"
                    ? "bg-amber-900 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                📚 Book List
              </button>

              <button
                onClick={() => setActiveTab("users")}
                className={`px-8 py-3 rounded-lg font-semibold transition ${
                  activeTab === "users"
                    ? "bg-amber-900 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                👤 Users
              </button>

            </div>
          </div>

          {/* BOOKS */}
          {activeTab === "books" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {allBooks?.length>0?
                allBooks?.map((item)=>(
                  <div className="bg-white rounded-xl shadow-lg p-5">
                <img
                  src={item.imageUrl}
                  className="w-full h-64 object-cover rounded-lg"
                  alt=""
                />

                <h2 className="text-xl font-bold mt-4">
                  {item.title}
                </h2>

                <p className="text-gray-500">
                  {item.author}
                </p>

                <p className="text-green-600 font-bold text-2xl mt-2">
                  {item.price}
                </p>

                {
                  item.status=="pending"&&
                  <div className="flex gap-3">
                        <button onClick={()=>handleApproval(item)}
                          className="flex items-center gap-1 rounded-lg bg-green-600 p-2 text-white hover:bg-green-700 transition"
                        >
                          <CheckCircle size={20} />
                          Approve
                        </button>

                        <button onClick={()=>handleReject(item)}
                          className="flex items-center gap-1 rounded-lg bg-red-600 p-2  text-white hover:bg-red-700 transition"
                        >
                          <XCircle size={20} />
                          Reject
                        </button>
                      </div>
                }
                {
                  item.status=="Approved"&&
                    <button 
                          className="flex items-center gap-1 rounded-lg bg-green-600 p-2 text-white hover:bg-green-700 transition"
                        >
                          <CheckCircle size={20} />
                          Approved
                        </button>
                }
                 {
                  item.status=="sold"&&
                    <button 
                          className="flex items-center gap-1 rounded-lg bg-blue-600 p-2 text-white hover:bg-green-700 transition"
                        >
                          <CheckCircle size={20} />
                          Sold  Out
                        </button>
                }
                 {
                  item.status=="Rejected"&&
                    <button 
                          className="flex items-center gap-1 rounded-lg bg-red-600 p-2 text-white hover:bg-green-700 transition"
                        >
                          <CheckCircle size={20} />
                          Rejected
                        </button>
                }

              </div>

                )):"No Books"
              }
              <div className="bg-white rounded-xl shadow-lg p-5 opacity-70">
                <img
                  src="https://m.media-amazon.com/images/I/71QKQ9mwV7L.jpg"
                  className="w-full h-64 object-cover rounded-lg"
                  alt=""
                />

                <h2 className="text-xl font-bold mt-4">
                  Rich Dad Poor Dad
                </h2>

                <p className="text-gray-500">
                  Robert Kiyosaki
                </p>

                <p className="text-red-600 font-bold text-2xl mt-2">
                  ₹450
                </p>

                <div className="mt-5 text-center">
                  
                </div>

              </div>

            </div>
          )}

          {/* USERS */}
          {activeTab === "users" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {allUsers?.length>0?allUsers?.map((item)=>(
                <div className="bg-white rounded-xl shadow-lg p-5">

                <div className="flex items-center gap-4">

                  <img
                    src={item.profile}
                    className="w-16 h-16 rounded-full"
                    alt=""
                  />

                  <div>
                    <h2 className="font-bold text-xl">
                      {item.username}
                    </h2>

                    <p className="text-gray-500">
                      {item.email}
                    </p>
                  </div>

                </div>

                <hr className="my-4" />

                <p>
                  <span className="font-semibold">User ID :</span>
                  {item._id}
                </p>

                <p className="mt-2">
                  <span className="font-semibold">Role :</span>
                  {item.role}
                </p>

                <p className="mt-2">
                  <span className="font-semibold">Status :</span>

                  <span className="ml-2 bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    Active
                  </span>
                </p>

              </div>
              )):"No Users"}

              <div className="bg-white rounded-xl shadow-lg p-5">

                <div className="flex items-center gap-4">

                  <img
                    src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    className="w-16 h-16 rounded-full"
                    alt=""
                  />

                  <div>
                    <h2 className="font-bold text-xl">
                      Emma Watson
                    </h2>

                    <p className="text-gray-500">
                      emma@gmail.com
                    </p>
                  </div>

                </div>

                <hr className="my-4" />

                <p>
                  <span className="font-semibold">User ID :</span>
                  789654
                </p>

                <p className="mt-2">
                  <span className="font-semibold">Role :</span>
                  User
                </p>

                <p className="mt-2">
                  <span className="font-semibold">Status :</span>

                  <span className="ml-2 bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    Active
                  </span>
                </p>

              </div>

            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default AdminBooks;