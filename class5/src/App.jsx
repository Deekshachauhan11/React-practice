import React, { useState } from 'react'
import Washroom from './components/Washroom'

const App = () => {


  let [gender, setGender] =  useState("Male")
  
  return (
    <div className='m-3'>
      <h1> Your is ~ {gender}</h1>
      <button className='bg-amber-600 px-4 py-2 rounded active:scale-95 mb-4' onClick={()=>{
        if(gender == "Male"){
           setGender("Female")
        }else if(gender == "Female"){
          setGender("Other")
        }
        else{
           setGender("Male")
        }
       
      }}>Change Gender</button>
      <Washroom user={gender}/>
 
    </div>
  )
}

export default App

