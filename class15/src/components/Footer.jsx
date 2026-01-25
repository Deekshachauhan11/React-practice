import React, { useContext } from 'react'
import { ThemeDataContext } from '../Context/ThemeContext'

const Footer = () => {
  const [naam, setNaam] = useContext(ThemeDataContext)
  return (
    <div className='bg-amber-800 flex justify-between text-white p-4'>
      <h1>This is Footer</h1>
      <h1>{naam}</h1>
      <button className='bg-black text-white py-2 px-4 rounded active:scale-95' onClick={()=>{
        if(naam === "light"){
          setNaam("red")
        }else{
          setNaam("light")
        }
      }}>Change Theme</button>
    </div>
  )
}

export default Footer
