import React, { useDebugValue, useEffect, useState } from "react";
import Header from "../hook_elements/Header";

function useUser() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setTimeout(() => setUser({ name: "Nodaco", online: true }), 2000);
  }, []);

  useDebugValue(user ? (user.online ? "Online" : "Offline") : "Loading ...");

  return user;
}

const DebugValue = () => {
  const user = useUser()
  return (
    <div>
      <Header />
      <div className="container mt-5">
        <p>Gắn nhãn hoặc mô tả cho custom hook.</p>
        <p>Hiển thị thông tin ngay trong React DevTools → debug nhanh hơn.</p>
        <p>Không ảnh hưởng đến logic app (chỉ để hỗ trợ dev).</p>
        <h4>Use Debug Value</h4>
        <br />
        <div>{user? `Hello ${user.name}` : "Loading...."}</div>
      </div>
    </div>
  );
};

export default DebugValue;
