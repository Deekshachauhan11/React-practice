import React, { createContext, useEffect, useState } from "react";
import { getData } from "../API/ProductApi";

export const ProductContextData = createContext();

const ProductContext = ({ children }) => {
  const [naam, setNaam] = useState([]);

 const setData = async ()=>{
    setNaam(await getData())
  }

  useEffect(function () {
    setData();
  }, []);

  return <ProductContextData.Provider value={naam}>
    {children}
  </ProductContextData.Provider>
};

export default ProductContext;
