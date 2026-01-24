import React from "react";
import { NavLink } from "react-router-dom";
import { color } from "three/tsl";

const Navbar = () => {
  return (
    <div className="bg-amber-600 text-white py-4 px-12 flex justify-between">
      Navbar
      <div className="flex gap-12">
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "black" : "white",
          })}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          style={({ isActive }) => ({
            color: isActive ? "black" : "white",
          })}
        >
          About
        </NavLink>
        <NavLink
          to="/course"
          style={({ isActive }) => ({
            color: isActive ? "black" : "white",
          })}
        >
          Course
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
