import { useState } from "react";

const App = () => {
  let [naam, setNaam] = useState("");
  let [role, setRole] = useState("");
  let [description, setDescription] = useState("");
  let [img, setImg] = useState("");

 
  
let Data = JSON.parse(localStorage.getItem("all-user")) || []

 let [allUser, setAllUser] = useState(Data);


  const submitHandler = (e) => {
    e.preventDefault();
    
    const oldUser = [...allUser]
    oldUser.push({ naam, role, img, description })

    setAllUser(oldUser);
    localStorage.setItem("all-user", JSON.stringify(oldUser))

    setDescription("");
    setImg("");
    setNaam("");
    setRole("");
  };

  const deleteHandler = (idx) => {
    const copyUser = [...allUser];
    copyUser.splice(idx, 1);

    setAllUser(copyUser);
    localStorage.setItem("all-user", JSON.stringify(copyUser))
  };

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
          return (
            <div
              key={idx}
              className="w-[16vw] rounded-xl p-5 text-center bg-white text-black flex flex-col items-center"
            >
              <img
                className="h-20 w-20 rounded-full object-cover object-top"
                src={elem.img}
              ></img>
              <h1 className="mt-1 text-xl font-semibold">{elem.naam}</h1>
              <h5 className="text-lg text-blue-500 font-semibold my-1">
                {elem.role}
              </h5>
              <p className="text-sm font-medium">{elem.description}</p>
              <button
                onClick={() => {
                  deleteHandler(idx);
                }}
                className="px-4 py-2 rounded bg-red-700 text-white font-semibold mt-3 cursor-pointer active:scale-95 "
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
