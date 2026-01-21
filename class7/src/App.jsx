import React, { useState } from "react";
import Card from "./components/Card";

const App = () => {
  let [naam, setNaam] = useState("");
  let [role, setRole] = useState("");
  let [description, setDescription] = useState("");
  let [img, setImg] = useState("");

  let [allUser, setAllUser] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(naam, role, description, img);

    setAllUser([...allUser, { naam, role, img, description }]);

    setDescription("");
    setImg("");
    setNaam("");
    setRole("");
  };

const deleteHandler = (idx)=>{
   const copyUser = [...allUser]
   copyUser.splice(idx, 1)

   setAllUser(copyUser)
}



  return (
    <div className="h-screen text-white bg-black">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-col px-2 py-2"
      >
        <input
          onChange={(e) => {
            setNaam(e.target.value);
          }}
          value={naam}
          className="border-2 px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Name"
        ></input>

        <input
          onChange={(e) => {
            setImg(e.target.value);
          }}
          value={img}
          className="border-2 px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Image URL"
        ></input>

        <input
          onChange={(e) => {
            setRole(e.target.value);
          }}
          value={role}
          className="border-2 px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Role"
        ></input>

        <input
          onChange={(e) => {
            setDescription(e.target.value);
          }}
          value={description}
          className="border-2 px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Description"
        ></input>

        <button className=" px-5 py-2 rounded m-2 w-fit bg-emerald-500 text-white active:scale-95 cursor-pointer">
          Create User
        </button>
      </form>

      <div className="flex p-4 gap-4 flex-wrap">
        {allUser.map(function (elem, idx) {
          return <Card idx={idx} elem={elem} deleteHandler={deleteHandler}/>
        })}
      </div>
    </div>
  );
};

export default App;
