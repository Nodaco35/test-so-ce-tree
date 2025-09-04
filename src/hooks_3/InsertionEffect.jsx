import React, { useInsertionEffect, useState } from "react";
import Header from "../hook_elements/Header";

const InsertionEffect = () => {
  const [color, setColor] = useState("red");

  useInsertionEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.textContent = `.dynamic-text { color : ${color}; }`;
    document.head.appendChild(styleTag);
    return()=>{
      document.head.removeChild(styleTag);
    }
  },[color]);
  return (
    <div>
      <Header />
      <div className="container mt-5">
        <p>
          Giống với UseEffect hoặc UseLayoutEffect nhưng chạy sớm hơn
          UseLayoutEffect với mục đích chèn CSS vào DOM trước khi layout và
          paint xảy ra - tránh hiện trường nháy trong UI
        </p>
        <h4>Use Insertion Effect</h4>
        <br />
        <p className="dynamic-text">Color of this text: {color}</p>
        <button onClick={()=>setColor("blue")} className="btn btn-secondary mb-2">Blue</button>
        <br />
        <button onClick={()=>setColor("green")} className="btn btn-secondary">Green</button>
      </div>
    </div>
  );
};

export default InsertionEffect;
