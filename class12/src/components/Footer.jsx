import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {


   const nav =  useNavigate()
  return (
    <div className='bg-amber-600 text-white flex  items-center justify-between py-3 px-12'>
      Footer
      <button onClick={()=>{
        nav('/course')
      }} className='bg-black py-3 px-6 rounded active:scale-95 cursor-pointer'>Explore Courses</button>
    </div>
  )
}

export default Footer
