import React, { useContext } from 'react'
import { ThemeDataContext } from '../Context/ThemeContext'

const Section1 = () => {
  const user = useContext(ThemeDataContext)
  return (
    <div  className='bg-blue-500 w-[50%] border-2 border-amber-50 p-4 text-white'>
      <h1>Section 1</h1>
      <p>{user}</p>
    </div>
  )
}

export default Section1
