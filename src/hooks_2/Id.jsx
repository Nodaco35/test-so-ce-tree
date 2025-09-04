import React, { useId } from "react";
import Header from "../hook_elements/Header";

const TextField = ({ label, type='text' }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <br />
      <input id={id} type={type}/>
    </div>
  );
};

const Id = () => {
  return (
    <div>
      <Header />
      <div className="container mt-5">
        <p>Tạo ra id duy nhất cho element, giúp liên kết label-input</p>
        <h4>Use Id</h4>
        <br />
        <TextField label={'Username'}/>
        <TextField label={'Password'} type="password"/>
      </div>
    </div>
  );
};

export default Id;
