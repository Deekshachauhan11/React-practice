import React, { useContext } from 'react'
import { UserDataContext } from '../Context/UserContext'

const Footer = () => {


  const data = useContext(UserDataContext)
  return (
    <div className='bg-amber-600 p-6 absolute bottom-0 w-screen text-white text-center'>
      This is footer {data}
    </div>
  )
}

export default Footer
