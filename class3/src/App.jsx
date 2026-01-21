import Card from './components/Card'

const App = (props) => {

  const user = ["anu", "krishna", "deeksha", "arjuna"]


  return (
    <div className='p-3 h-screen bg-black'>
     {user.map(function(elem){
      return <Card user={elem}/>
     })}
    </div>
  )
}

export default App

