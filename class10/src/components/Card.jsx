import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

const Card = () => {
  let [naam, setNaam] = useState();

  let [num, setNum] = useState(0);

  const api = async () => {
    const response = await axios.get("https://randomuser.me/api/");
    setNaam(response.data.results[0].name.first);
  };

  useEffect(() => {
    api();
  }, [num]);

  return (
    <div>
      {naam}
      
      <h1>{num}</h1>
      <button
        onClick={() => {
          setNum(num + 1);
        }}
      >
        Click here
      </button>
    </div>
  );
};

export default Card;
