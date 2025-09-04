import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import Header from "../hook_elements/Header";

const MyInput = forwardRef((props, ref) => {
  return <input ref={ref} placeholder="Input something.... " />;
});

const MyInput_2 = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focusInput: () => {
      inputRef.current.focus();
    }
  }));

  return <input ref={inputRef} placeholder="Input something.... " />;
});

const ImperativeHandle = () => {
  const refInput = useRef();
  const refInput_2 = useRef();
  const [isUse, setIsUse] = useState(true);
  return (
    <div>
      <Header />
      <div className="container mt-5">
        <p>
          Dùng cho Component con có thuộc tính Ref sẽ đóng gói lại - cung cấp
          cho Component cha những phương thức mà cha có thể truy cập và cha sẽ
          không thể gọi những phương thức khác liên quan đến Ref của component
          con
        </p>
        <h4>Use ImperativeHandle</h4>

        <button
          onClick={() => setIsUse((pre) => !pre)}
          className={`${isUse ? "btn btn-primary mb-4" : "btn btn-dark mb-4"}`}
        >
          Use ImperativeHandle ? : {isUse ? "NO" : "YES"}
        </button>
        <br />

        <p>Check console log</p>

        <br />

        {isUse ? (
          <>
            <MyInput_2 ref={refInput_2} />
            <br />
            <button
              className="btn btn-secondary"
              onClick={() => refInput_2.current.focusInput()}
            >
              Focus Input
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => console.log(refInput_2.current.value)}
            >
              Log ref value
            </button>
          </>
        ) : (
          <>
            <MyInput ref={refInput} />
            <br />
            <button
              className="btn btn-secondary"
              onClick={() => refInput.current.focus()}
            >
              Focus Input
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => console.log(refInput.current.value)}
            >
              Log ref value
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ImperativeHandle;
