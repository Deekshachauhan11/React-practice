import React from 'react'

const App = () => {
  
  const ab = (a) =>{
    console.log("hello", a)
  }
 

  return (
    <div>
      <button onClick={()=> ab(34)} className='active:scale-90 bg-emerald-700 text-white px-3 py-3 rounded-xl m-3'>Click Now</button>
    </div>
  )
}

export default App


