import React from 'react'
import { useState } from 'react'
import Navbar from './components/Navbar'

const App = () => {


  let [theme, setTheme] = useState("")

  const changeTheme = (newTheme) =>{
    setTheme(newTheme)
  }

  return (
    <div>
      <h1>Theme is {theme}</h1>
      <Navbar changeTheme={changeTheme}/>
    </div>
  )
}

export default App
