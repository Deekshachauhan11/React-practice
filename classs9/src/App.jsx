import axios from 'axios'
import { useEffect, useState } from 'react'
import { ValueSlider } from 'three/examples/jsm/inspector/ui/Values.js'
import User from './components/User'

const App = () => {

  let [val, setVal] = useState([])

  async function getData(){
    const {data} = await axios.get('https://fakestoreapi.com/products')
    console.log(data)
    setVal(data)
  }
 
  useEffect(() =>{
    getData()
  }, [])

  return (
    <div>
     <div className='all-card'>
       {val.map(function(elem, idx){
          return <div key={idx}>
            <User elem={elem}/>
          </div>
      })}
     </div>
    </div>
  )
}

export default App

