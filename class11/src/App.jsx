import About from './components/pages/About'
import Men from './components/pages/Men'
import Women from './components/pages/Women'
import Random from './components/pages/Random'
import Home from './components/pages/Home'
import {Route, Routes} from 'react-router-dom'
import Product from './components/pages/Product'
import Navbar from './components/Navbar'
import Courses from './components/pages/Courses'
import NotFound from './components/NotFound'
import AnyCourse from './components/pages/AnyCourse'
import CourseDetail from './components/pages/CourseDetail'


const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/product' element={<Product />}></Route>
        <Route path='/course' element={<Courses />}></Route>


        {/* Nested routes */}
        <Route path='/product/men' element={<Men />}></Route>
        <Route path='/product/women' element={<Women />}></Route>
         
         {/* Dynamic routes */}
        <Route path='/product/:id' element={<Random />}></Route>
       
        {/* Nested Dynamic routes */}
        <Route path='/course/:id' element={<AnyCourse/>}></Route>
        <Route path='/course/:id/detail' element={<CourseDetail/>}></Route>

         {/* Not found page */}
        <Route path='*' element={<NotFound/>}></Route>


      </Routes>
    </div>
  )
}

export default App


