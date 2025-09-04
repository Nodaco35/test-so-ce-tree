import React, { useCallback, useState } from "react";
import Header from "../hook_elements/Header";
import CallBack_memo from "../hook_elements/CallBack_memo";


const Callback = () => {
  const [count, setCount] = useState(0);

  const [isUse, setIsUse] = useState(true);

  const handleIncrease = useCallback(() => {
    setCount(pre => pre + 1);
  },[])

  const handleIncrease_2 = () => {
    setCount(pre => pre + 1);
  }

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h4>UseCallback</h4>
        
        <br />

        <button onClick={()=>setIsUse(pre=>!pre)} className={`${isUse ? "btn btn-primary mb-4": "btn btn-dark mb-4"}`}>Use call back ? : {isUse ? "NO" :"YES"}</button>

        <CallBack_memo onIncrease={isUse ? handleIncrease : handleIncrease_2}/>

        <h1>
            {count}
        </h1>

        <h2>Check console log</h2>
        
      </div>
    </div>
  );
};

export default Callback;
