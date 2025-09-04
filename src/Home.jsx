import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "./hook_elements/Header";

const Home = () => {
    const nav = useNavigate();
  return (
    <div className="container">
        <Header/>
        <h3 className="my-5 mx-5">WELCOME HOMEPAGE, PLEASE CHOOSE METHOD YOU WANT TO SEE AT HEADER</h3>
    </div>
  );
};

export default Home;
