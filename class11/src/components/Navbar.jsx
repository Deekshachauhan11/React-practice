import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex justify-between px-14 py-6 bg-pink-900 text-white">
      <h1>Navbar</h1>
      <input
        className="border-2 rounded py-2 px-9 outline-0"
        type="text"
        placeholder="Write something.."
      ></input>
      <div className="flex gap-16 text-[16px]">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/product">Product</Link>
        <Link to="/course">Courses</Link>
      </div>
    </div>
  );
};

export default Navbar;
