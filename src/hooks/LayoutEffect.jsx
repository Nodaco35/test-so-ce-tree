import React, { useEffect, useLayoutEffect, useState } from "react";
import Header from "../hook_elements/Header";

const LayoutEffect = () => {
  const [count_1, setCount_1] = useState(0);
  const [count_2, setCount_2] = useState(0);

  useEffect(() => {
    if (count_1 > 3) {
      setCount_1(0);
    }
  }, [count_1]);
  useLayoutEffect(() => {
    if (count_2 > 3) {
      setCount_2(0);
    }
  }, [count_2]);

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <p>
          Hiếm khi sử dụng, sử dụng thay cho useEffect khi cần thiết chạy
          useLayoutEffect trước re-render
        </p>

        <div className="mt-2">
          <h4>Use Effect:</h4>
          <h3 className="mb-3">Count: {count_1}</h3>
          <button
            className="btn btn-primary mx-5"
            onClick={() => setCount_1((pre) => pre + 1)}
          >
            +
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setCount_1((pre) => pre - 1)}
          >
            -
          </button>
        </div>

        <div className="mt-5">
          <h5>Use Layout Effect:</h5>
          <h3 className="mb-3">Count: {count_2}</h3>
          <button
            className="btn btn-primary mx-5"
            onClick={() => setCount_2((pre) => pre + 1)}
          >
            +
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setCount_2((pre) => pre - 1)}
          >
            -
          </button>
        </div>

        <h3 className="mt-5">USE LAYOUT không nháy 4 như USE EFFECT</h3>
      </div>
    </div>
  );
};

export default LayoutEffect;
