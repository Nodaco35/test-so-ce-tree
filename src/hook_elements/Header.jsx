import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const nav = useNavigate();
  return (
    <div className="container mt-3">
      <div className="d-flex mx-1 justify-content-around">
        <div>
          <button className="btn btn-light" onClick={() => nav("/")}>
            HOME
          </button>
        </div>
        <div>
          <button className="btn btn-primary" onClick={() => nav("/state")}>
            USE STATE
          </button>
        </div>
        <div>
          <button className="btn btn-secondary" onClick={() => nav("/effect")}>
            USE EFFECT
          </button>
        </div>
        <div>
          <button
            className="btn btn-danger"
            onClick={() => nav("/layout-effect")}
          >
            USE LAYOUT EFFECT
          </button>
        </div>
        <div>
          <button
            className="btn btn-info"
            onClick={() => nav("/ref")}
          >
            USE REF
          </button>
        </div>
        <div>
          <button className="btn btn-warning" onClick={() => nav("/context")}>
            USE CONTEXT
          </button>
        </div>
        <div>
          <button className="btn btn-success" onClick={() => nav("/callback")}>
            USE CALLBACK
          </button>
        </div>
        <div>
          <button className="btn btn-primary" onClick={() => nav("/memo")}>
            USE MEMO
          </button>
        </div>
        <div>
          <button className="btn btn-secondary" onClick={() => nav("/reducer")}>
            USE REDUCER
          </button>
        </div>
      </div>

      <div className="d-flex mx-1 mt-2 justify-content-around">
        <div>
          <button className="btn btn-secondary" onClick={() => nav("/imperativeHandle")}>
            USE ImperativeHandle
          </button>
        </div>
        <div>
          <button className="btn btn-secondary" onClick={() => nav("/debugValue")}>
            USE DebugValue
          </button>
        </div>
        <div>
          <button className="btn btn-secondary" onClick={() => nav("/deferredValue")}>
            USE DeferredValue
          </button>
        </div>
        <div>
          <button className="btn btn-secondary" onClick={() => nav("/transition")}>
            USE Transition
          </button>
        </div>
        <div>
          <button className="btn btn-secondary" onClick={() => nav("/id")}>
            USE Id
          </button>
        </div>
      </div>

      <div className="d-flex mx-1 mt-2 justify-content-around">
        <div>
          <button className="btn btn-light" onClick={() => nav("/syncExternalStore")}>
            USE SyncExternalStore
          </button>
        </div>
        <div>
          <button className="btn btn-light" onClick={() => nav("/insertionEffect")}>
            USE InsertionEffect
          </button>
        </div>
        <div>
          <button className="btn btn-info" onClick={() => nav("/optimistic")}>
            USE Optimistic
          </button>
        </div>
        <div>
          <button className="btn btn-info" onClick={() => nav("/formStatus")}>
            USE FormStatus
          </button>
        </div>
        <div>
          <button className="btn btn-info" onClick={() => nav("/formState")}>
            USE FormState
          </button>
        </div>
        <div>
          <button className="btn btn-info" onClick={() => nav("/actionState")}>
            USE ActionState
          </button>
        </div>
      </div>


    </div>
  );
};

export default Header;
