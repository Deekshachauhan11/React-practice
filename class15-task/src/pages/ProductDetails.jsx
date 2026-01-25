import React, { useContext } from 'react'
import { ProductContextData } from '../context/ProductContext'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
  const user = useContext(ProductContextData)

  const {id} = useParams()

  const SelectData = user.find((elem)=>{
      elem.id == id
  })
  
  return (
    <div className='w-[20vw] h-[35vh] bg-amber-200 rounded p-4 block'>
            <img className='h-[18vh]' src={SelectData.image}></img>
            <h1 className='font-bold flex flex-wrap'>{SelectData.title}</h1>
          </div>
  )
}

export default ProductDetails
