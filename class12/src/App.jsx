import React from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Kodr from "./pages/Kodr";
import Kodx from "./pages/Kodx";
import AllCourses from "./pages/AllCourses";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}>
          {" "}
        </Route>
        <Route path="/about" element={<About />}>
          {" "}
        </Route>
        <Route path="/course" element={<Courses />}>
         <Route path="/course" element={<AllCourses />}>
            {" "}
          </Route>
          <Route path="/course/kodr" element={<Kodr />}>
            {" "}
          </Route>
          <Route path="/course/kodx" element={<Kodx />}>
            {" "}
          </Route>
        </Route>
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
