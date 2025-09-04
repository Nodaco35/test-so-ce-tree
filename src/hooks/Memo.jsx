import React, { useMemo, useState } from "react";
import Header from "../hook_elements/Header";

const Memo = () => {
  const [price, setPrice] = useState(0);
  const [name, setName] = useState("");
  const [productList, setProductList] = useState([]);
  const [isUse, setIsUse] = useState(true);

  const handleAddProduct = () => {
    setProductList([
      ...productList,
      {
        name,
        price: +price,
      },
    ]);
  };

  const total_2 = () => {
    console.log("Tính lại");
    return productList?.reduce((total, prod) => {
      return total + prod.price;
    }, 0);
  };

  const total = useMemo(() => {
    console.log("Tính lại");
    return productList?.reduce((total, prod) => {
      return total + prod.price;
    }, 0);
  }, [productList]);

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <div className="mb-2">
          <p>
            Dùng để lưu lại hàm ( tính total ) tránh re-render chạy lại hàm.
            Khác với useCallback: useMemo phức tạp hơn, lưu và return lại giá
            trị cần lưu tránh tính toán lại
          </p>
        </div>
        <h4>Use Memo</h4>

        <button
          onClick={() => setIsUse((pre) => !pre)}
          className={`${isUse ? "btn btn-primary mb-4" : "btn btn-dark mb-4"}`}
        >
          Use call back ? : {isUse ? "NO" : "YES"}
        </button>

        <h5>Total: {isUse ? total : total_2()}</h5>

        <input
          type="text"
          placeholder="name"
          className="mx-1"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="price"
          className="mx-1"
          onChange={(e) => setPrice(e.target.value)}
        />

        <button className="btn btn-dark" onClick={handleAddProduct}>
          Add Product
        </button>

        <br />
        {productList && (
          <div>
            <h5>Product list:</h5>
            {productList.map((prod, i) => (
              <li key={i}>
                {prod.name} - {prod.price}
              </li>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Memo;
