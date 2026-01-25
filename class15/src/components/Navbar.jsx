import React, { useContext } from 'react'
import { ThemeDataContext } from '../Context/ThemeContext'

const Navbar = () => {


  const [naam, setNaam] = useContext(ThemeDataContext)
  return (
    <div className='bg-amber-800 flex justify-between text-white p-4'>
      <h1>This is Navbar</h1>
      <h1>{naam}</h1>
      <button onClick={()=>{
        if(naam === "light"){
          setNaam("black")
        }else(
          setNaam("light")
        )
      }} className='bg-black text-white py-2 px-4 rounded active:scale-95'>Change theme</button>
    </div>
  )
}

export default Navbar
