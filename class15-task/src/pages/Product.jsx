import React, { useContext } from 'react'
import { ProductContextData } from '../context/ProductContext'
import { Link } from 'react-router-dom'

const Product = () => {
 let user =  useContext(ProductContextData)
  return (
     <div className='flex flex-wrap gap-4'>
      {user.map(function(elem, idx){
        return <Link key={idx} to={`/products/${elem.id}`}>
          <div className='w-[20vw] h-[35vh] bg-amber-200 rounded p-4 block'>
            <img className='h-[18vh]' src={elem.image}></img>
            <h1 className='font-bold flex flex-wrap'>{elem.title}</h1>
          </div>
        </Link>
      })}
    </div>
  )
}

export default Product
