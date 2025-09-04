import React, { useOptimistic, useRef, useState } from "react";
import Header from "../hook_elements/Header";

const Optimistic = () => {
  const [comments, setComments] = useState(["Comment 1", "Comment 2"]);
  const [comment, setComment] = useState("");

  const [optimistic, addOptimistic] = useOptimistic(
    comments,
    (state, newComment) => [...state, newComment]
  );

  const addComment = (value) => {
    if (!value) return;
    addOptimistic(value);
    setComments((pre) => [...pre, value]);

    setTimeout(() => {
      console.log("Server OK");
    }, 1000);
    setComment("");
  };
  return (
    <div>
      <Header />
      <div className="container mt-5">
        <p>
          Đơn giản hoá việc Update state ở Client với trạng thái Server OK ngay
          sau khi thực hiện thao tác ( Giúp UI không cần chờ Server phản hồi )
        </p>
        <h4>Use Optimistic</h4>
        <br />
        <ul>
          {optimistic?.map((content, i) => (
            <li key={i}>{content}</li>
          ))}
        </ul>
        <p>Add comment</p>
        <input
          type="text"
          placeholder="Comment...."
          value={comment}
          onChange={(e) => ( setComment(e.target.value))}
        />
        <p>{comment ? comment : "No comment"}</p>
        <button
          className="btn btn-secondary"
          onClick={() => addComment(comment)}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default Optimistic;
