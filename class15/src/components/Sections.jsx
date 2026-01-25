import React from 'react'
import Section1 from './Section1'
import Section2 from './Section2'


const Sections = () => {
  return (
    <div className='h-[82vh] bg-gray-200 flex justify-between'>
      <Section1 />
      <Section2 />
    </div>
  )
}

export default Sections
