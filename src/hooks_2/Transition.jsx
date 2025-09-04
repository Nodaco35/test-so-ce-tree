import React, { useState, useTransition } from "react";
import Header from "../hook_elements/Header";

const Transition = () => {
  const [count, setCount] = useState(0);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(() => setCount((pre) => pre + 1));
  }

  return (
    <div>
      <Header />
      <div className="container mt-5">
        <p>
          Dùng để biến 1 state update thành ưu tiên thấp. Từ đó React sẽ xử lý
          các update UI quan trọng trước ( input, animation... ) sau đó mới thực
          hiện update low priority
        </p>
        <h4>Use Transition</h4>

        <br />
        <button onClick={handleClick} className="btn btn-secondary">Increase</button>
        <br />
        <br />
        <div>{isPending ? <p>Loading....</p> : <p>Count :{count}</p>}</div>
      </div>
    </div>
  );
};

export default Transition;
