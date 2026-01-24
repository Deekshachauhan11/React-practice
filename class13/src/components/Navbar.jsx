import React from "react";
import { useState } from "react";

const Navbar = (props) => {
  let [newTheme, setNewTheme] = useState("");

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          props.changeTheme(newTheme);
          setNewTheme("");
        }}
      >
        <input
          onChange={(e) => {
            setNewTheme(e.target.value);
          }}
          type="text"
          placeholder="Enter theme"
        ></input>

        <button>Submit</button>
      </form>
    </div>
  );
};

export default Navbar;
