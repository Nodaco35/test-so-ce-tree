import React, { useDeferredValue, useMemo, useState } from "react";
import Header from "../hook_elements/Header";

const bigList = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

const DeferredValue = () => {
  const [input, setInput] = useState("");
  const defferInput = useDeferredValue(input);

  const filtered = useMemo(() => {
    console.log("Filtering...");
    return bigList.filter((item) =>
      item.toLowerCase().includes(defferInput.toLowerCase())
    );
  });

  return (
    <div>
      <Header />
      <div className="container mt-5">
        <p>
          Tạo ra một "bản copy chậm" của một giá trị (thường là state). Giúp trì
          hoãn giá trị nặng ( filter nhiều phần tử ), giữ cho UI phản hồi nhanh
          ( trong gõ input trở nên mượt mà hơn )
        </p>
        <h4>Use Defered Value</h4>

        <div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <ul>
            {filtered.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p></p>
        </div>
      </div>
    </div>
  );
};

export default DeferredValue;
