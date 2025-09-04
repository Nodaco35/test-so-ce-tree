import React, { useEffect, useState } from "react";
import Header from "../hook_elements/Header";

const Effect = () => {
  const [typeOfData, setTypeOfData] = useState("posts");
  const [data, setData] = useState([]);
  const [tabs, setTabs] = useState(["albums", "posts", "users"]);
  const [tab, setTab] = useState("");
  

  const fetchData = async () => {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/" + typeOfData
    );
    if (res.ok) {
      const dataTaken = await res.json();
      setData(dataTaken);
    }
  };

  useEffect(() => {
    fetchData();
  }, [typeOfData]);

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h4>UseEffect</h4>
        <p>
          The data below from :{" "}
          <a
            href="https://jsonplaceholder.typicode.com/"
            className=""
            target="_blank"
          >
            JSON PLACEHOLDER
          </a>{" "}
        </p>
        <div className="d-flex justify-content-around mx-10">
          <div>
            {tabs.map((tab) => (
              <button
                className={`${
                  tab === typeOfData ? "btn btn-primary" : "btn btn-dark"
                } mx-2`}
                onClick={() => setTypeOfData(tab)}
                key={tab}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <hr/>

        <div className="d-flex flex-column justify-content-center align-items-center mt-3">
          <h5>
            Add more data <strong>(FROM JSON PLACEHOLDER)</strong>
          </h5>
          <div>
            <input type="text" className="inputGroup-sizing-default" onChange={(e)=>setTab(e.target.value)}/>
            <button className="btn btn-dark" onClick={()=>setTabs([...tabs,tab])}>ADD</button>
          </div>
        </div>

        <div className="mt-5">
          <h5>{typeOfData.toUpperCase() + " data:"}</h5>
          {data?.map((element) => (
            <div key={element.id}>- {element.title || element.name}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Effect;
