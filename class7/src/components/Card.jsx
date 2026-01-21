import React from "react";

const Card = (props) => {
  return (
    <div className="w-[16vw] rounded-xl p-5 text-center bg-white text-black flex flex-col items-center">
      <img
        className="h-20 w-20 rounded-full object-cover object-top"
        src={props.elem.img}
      ></img>
      <h1 className="mt-1 text-xl font-semibold">{props.elem.naam}</h1>
      <h5 className="text-lg text-blue-500 font-semibold my-1">{props.elem.role}</h5>
      <p className="text-sm font-medium">{props.elem.description}</p>
      <button
        onClick={() => {
          props.deleteHandler(props.idx);
        }}
        className="px-4 py-2 rounded bg-red-700 text-white font-semibold mt-3 cursor-pointer active:scale-95 "
      >
        Remove
      </button>
    </div>
  );
};

export default Card;
