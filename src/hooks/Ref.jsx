import React, { useRef, useState } from "react";
import Header from "../hook_elements/Header";

const Ref = () => {
  const [time, setTime] = useState(60);

  let timeID = useRef();

  const handleStart = () => {
    timeID.current = setInterval(() => {
      setTime((pre) => pre - 1);
    }, 1000);
  };

  const handleStop = () => {
    clearInterval(timeID.current);
  };

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <div className="mb-2">
          <p>
            Dùng để lưu tham chiếu của hàm để khi re-render lại ( Hoặc có thể lưu giá trị của 1 biến như useState để ứng dụng không re-render quá nhiều - có thể ứng dụng trong input )
          </p>
        </div>
        <h4>UseRef</h4>

        <div className="mt-5">
          <h1>{time}</h1>
          <div className="d-flex">
            <button className="btn btn-dark mx-2" onClick={handleStart}>
              Start
            </button>
            <button className="btn btn-dark" onClick={handleStop}>
              Stop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ref;
