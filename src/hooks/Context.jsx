import React, { createContext, useContext, useState } from "react";
import Header from "../hook_elements/Header";
import Content from "../hook_elements/Content";
import { ThemeContext, ThemeProvider } from "../hook_elements/ThemeContext";

const Context = () => {

  const context = useContext(ThemeContext);

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h4>UseContext</h4>
        <div className="mt-3">
          <h5>Theme: {context.theme}</h5>
          <button onClick={context.handleSetTheme} className="btn btn-secondary">Change to  {context.theme=="light" ? "DARK" : "LIGHT"}</button>
          <br />
          <br />
          <Content/>
        </div>
      </div>
    </div>
  );
};

export default Context;
