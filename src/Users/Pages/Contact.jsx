import React from 'react'
import Header from '../Components/Header'
import { FaLocationDot } from 'react-icons/fa6'
import { FaEnvelope, FaPhoneAlt } from 'react-icons/fa'
function Contact() {
  return (
    <div>
      <Header/>
      <h1 className='text-4xl text-center mt-10'>Contacts</h1>
      <p className='text-center px-50 mt-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae facere explicabo enim saepe nostrum suscipit architecto aperiam iusto. Quo excepturi possimus ipsum veritatis sequi neque dignissimos sit, eaque dolorem voluptate.
      Voluptates error illum minima officia blanditiis impedit veniam dolor officiis doloribus culpa quas quod commodi quo aliquam sapiente nobis, tempora, maiores esse odit omnis? Quasi atque tempore asperiores assumenda tempora!
      Non distinctio fuga fugiat magni cum, est iusto autem eligendi iure sunt placeat, ea voluptatum temporibus debitis qui dicta natus! Quaerat, repudiandae odit nam tempora similique eligendi molestiae voluptatem sequi?</p>
      <div className='flex justify-between px-90 mt-10'>
        <FaLocationDot className='bg-gray-500 border rounded-full h-10 w-10 p-1 inline'/><label>123 Main Street, Apt 48, Anytown, CA 91234</label>
        <FaPhoneAlt className='bg-gray-500 border rounded-full h-10 w-10 p-1 inline'/><label>+91 9876543210</label>
        <FaEnvelope className='bg-gray-500 border rounded-full h-10 w-10 px-1 inline'/><label>bookstore@gmail.com</label>
      </div>
      <div className='px-30 flex mt-5 gap-10'>
  
  <div className='bg-gray-400 p-10 flex-1'>
    <div>
      <h2 className='text-xl text-center mt-5'>Send me a message</h2>
      <input type="text" placeholder='Name' className='block mt-5 w-full p-2 border bg-white'/>
      <input type="email" placeholder='E-Mail Id' className='block mt-5 w-full p-2 border bg-white' />
      <textarea placeholder='Message' className='block mt-5 w-full p-2 border bg-white' rows={10}></textarea>
    </div>
  </div>
  <div className='flex-1'>
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.975153567701!2d76.34006767505367!3d10.018908872709051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080ffce877d5ef%3A0x8bef6870ad11b98!2sLuminar%20Technolab%20-%20Python%2C%20Data%20Science%2C%20AI%2C%20ASP.NET%2C%20Flutter%2C%20Software%20Testing%20Training%20Institute%20in%20Kochi!5e0!3m2!1sen!2sin!4v1780046626470!5m2!1sen!2sin" className='w-full h-full' ></iframe>
  </div>

</div>
    </div>
  )
}

export default Contact
