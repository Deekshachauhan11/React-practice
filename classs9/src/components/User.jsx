import React from 'react'
import { cover } from 'three/src/extras/TextureUtils.js'

const User = ({elem}) => {

const clr1 = Math.floor(Math.random()*256)
const clr2 = Math.floor(Math.random()*256)
const clr3 = Math.floor(Math.random()*256)


  return (
    <div style={{backgroundColor:`rgb(${clr1},${clr2},${clr3})`, color:'white'}} className='card'>
        <img style={{width:100, objectFit:cover}} src={elem.image} alt=''></img>
      <h3>{elem.id}</h3>
      <h3>{elem.category}</h3>
      <p style={{fontSize:8,}}>{elem.description}</p>
    </div>
  )
}

export default User
