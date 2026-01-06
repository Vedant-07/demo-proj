import React from "react";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Item } from "../components/Item";

const ProductPage = () => {
  const products = useSelector((state) => state.products);

  useEffect(() => {
    console.log("from product page", products);
  }, [products]);

  //error boundary left to ad here
  return (
    <>
      {products &&
        products.length > 0 &&
        products.map((item) => (
          <div className="hero mt-4">
            <Item
              desc={item.description}
              title={item.title}
              key={item.id}
              price={item.price}
            />
          </div>
        ))}
    </>
  );
};

export default ProductPage;
