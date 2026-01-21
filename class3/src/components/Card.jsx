

const Card = (props) => {
  return (
    <div className='bg-white m-2 rounded px-5 py-3 w-fit'>
      <h1 className='text-2xl font-semibold'>{props.user}</h1>
    </div>
  )
}

export default Card
