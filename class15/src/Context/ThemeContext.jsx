import React, { createContext, useState } from "react";

export const ThemeDataContext = createContext()

const ThemeContext = ({children}) => {
  let [theme, SetTheme] = useState("light")
  return (
    <div>
      <ThemeDataContext.Provider value={[theme, SetTheme]}>
        {children}
      </ThemeDataContext.Provider>
    </div>
  );
};

export default ThemeContext;
