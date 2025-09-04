import React, { useReducer } from "react";
import Header from "../hook_elements/Header";

const initialState = { count: 0 };
function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    case "RESET":
      return { count: 0 };
    default:
      return state;
  }
}

const Reducer = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h4>UseReducer</h4>
        <h3 className="mb-3">Count: {state.count}</h3>

        <button
          className="btn btn-primary mx-3"
          onClick={() => dispatch({ type: "INCREMENT" })}
        >
          +
        </button>

        <button
          className="btn btn-secondary mx-3"
          onClick={() => dispatch({ type: "DECREMENT" })}
        >
          -
        </button>

        <button
          className="btn btn-danger mx-3"
          onClick={() => dispatch({ type: "RESET" })}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Reducer;
