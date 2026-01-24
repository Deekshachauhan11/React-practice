import React from 'react'
import { Outlet } from 'react-router-dom'

const Courses = () => {
  return (
    <div className='bg-black text-white h-[85vh] flex items-center text-6xl font-semibold justify-center'>
      Courses page
       <Outlet />
    </div>
  )
}

export default Courses
