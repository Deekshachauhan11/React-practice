import React, { useContext } from 'react'
import { UserDataContext } from '../Context/UserContext'

const Navbar = (props) => {
const data = useContext(UserDataContext)
  return (
    <div className='bg-amber-600 p-6 text-white text-center'>
      This is Navbar {data}
    </div>
  )
}

export default Navbar
