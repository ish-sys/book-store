
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Users/Pages/Home'
import Contact from './Users/Pages/Contact'
import AllBooks from './Users/Pages/AllBooks'
import Auth from './Pages/Auth'
import ViewBook from './Users/Pages/ViewBook'
import Profile from './Users/Pages/Profile'
import Pnf from './Pages/Pnf'
import Footer from './Components/Footer'
import { useState } from 'react'
import Preloader from './Components/Preloader'
import PaymentFailed from './Users/Pages/PaymentFailed'
import PaymentSuccess from './Users/Pages/PaymentSuccess'
import AdminHome from './admin/pages/AdminHome'
import AdminBooks from './admin/pages/AdminBooks'
import AdminSettings from './admin/pages/AdminSettings'
import AdminCareers from './admin/pages/AdminCareers'

function App() {

  const[loader,setLoader]=useState(true)
  
  setTimeout(()=>{
    setLoader(false)
  },7500)

  return (
    <>
      <Routes>
        {/* Common Route Pages */}
        <Route path='' element={loader?<Preloader/>:<Home />} />
        <Route path='contact' element={<Contact />} />
        <Route path='all-books' element={<AllBooks />} />
        <Route path='login' element={<Auth />} />
        <Route path='register' element={<Auth register />} />

        {/* User Routes */}
        <Route path='view/:id' element={<ViewBook />} />
        <Route path='profile' element={<Profile />} />

        {/* Admin Routes */}
        <Route path='/admin-home' element={<AdminHome />} />
        <Route path='/admin-books' element={<AdminBooks />} />
        <Route path='/admin-career' element={<AdminCareers />} />
        <Route path='/admin-settings' element={<AdminSettings />} />

        {/* PNF */}
        <Route path='/*' element={<Pnf />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-failed" element={<PaymentFailed />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
