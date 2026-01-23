import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import Card from './components/Card'

const App = () => {

  let [number1, setNumber1] = useState(0)
  let [number2, setNumber2] = useState(0)
  let [number3, setNumber3] = useState(0)


  useEffect(()=>{
    console.log("useEffect is running")
  },[number1])

  return (
    <div>
      <h1>{number1}</h1>
      <button onClick={()=>{
        setNumber1(Math.floor(Math.random()*100))
      }}>Click Number 1</button>
      <br></br>
      <br></br>

    <h1>{number2}</h1>
      <button onClick={()=>{
        setNumber2(Math.floor(Math.random()*100))
      }}>Click Number 2</button>
      <br></br>
      <br></br>

      <h1>{number3}</h1>
      <button onClick={()=>{
        setNumber3(Math.floor(Math.random()*100))
      }}>Click Number 3</button>
      <br></br>
      <br></br>

      <Card />
    </div>

    
  )
}

export default App

