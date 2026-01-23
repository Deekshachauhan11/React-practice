import React from "react";
import { useParams } from "react-router-dom";

const AnyCourse = () => {
  let param = useParams();
  console.log(param)
  return (
    <div className="text-5xl flex items-center justify-center bg-black text-white w-screen h-[90vh] underline">
      {param.id} Any Courses page
    </div>
  );
};

export default AnyCourse;
