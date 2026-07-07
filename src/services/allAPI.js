import { commonAPI } from "./commonAPI";
import { server_url } from "./server_url";

// Register

export const registerAPI=(reqBody)=>{
  return commonAPI('POST',`${server_url}/register`,reqBody,{})
}

// Login
export const loginAPI=(reqBody)=>{
  return commonAPI('POST',`${server_url}/login`,reqBody,{})
}

// Google Authentication
export const googleAuthAPI=(reqBody)=>{
  return commonAPI('POST',`${server_url}/googleLogin`,reqBody,{})
}

// Get Home books
export const getHomeBookAPI=()=>{
  return commonAPI('GET',`${server_url}/api/homebooks`,{},{})
}

// Get all books
export const getAllBookAPI=(searchKey,reqHeader)=>{
  return commonAPI('GET',`${server_url}/api/books?search=${searchKey}`,{},reqHeader)
}

// Get a Book
export const getABookAPI=(id,reqHeader)=>{
  return commonAPI('GET',`${server_url}/api/books/${id}`,{},reqHeader)
}

// Add a Book
export const AddABookAPI=(reqBody,reqHeader)=>{
  return commonAPI('POST',`${server_url}/api/addBook`,reqBody,reqHeader)
}

export const updateUserAPI=(reqBody,reqHeader)=>{
  return commonAPI('PUT',`${server_url}/updateUser`,reqBody,reqHeader)
}

export const makePaymentAPI=(reqBody,reqHeader)=>{
  return commonAPI('PUT',`${server_url}/makePayment`,reqBody,reqHeader)
}

export const getAllAdminBookAPI=(reqHeader)=>{
  return commonAPI('GET',`${server_url}/api/getAllBooks`,{},reqHeader)
}

export const getAllUsersAPI=(reqHeader)=>{
  return commonAPI('GET',`${server_url}/api/getAllUsers`,{},reqHeader)
}

export const approvalAPI=(reqBody,reqHeader)=>{
  return commonAPI('PUT',`${server_url}/api/bookApproval`,reqBody,reqHeader)
}

export const rejectAPI=(reqBody,reqHeader)=>{
  return commonAPI('PUT',`${server_url}/api/bookReject`,reqBody,reqHeader)
}