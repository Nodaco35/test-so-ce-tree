import React, { useState } from "react";
import Header from "../hook_elements/Header";

const State = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Header />
      
      <div className="container mt-5">
        <h4>UseState</h4>
        <h3 className="mb-3">Count: {count}</h3>
        <button
          className="btn btn-primary mx-5"
          onClick={() => setCount((pre) => pre + 1)}
        >
          +
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => setCount((pre) => pre - 1)}
        >
          -
        </button>
      </div>
    </div>
  );
};

export default State;
