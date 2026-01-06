import React from "react";
import { useEffect } from "react";
import { Outlet } from "react-router";
import { addAllProducts } from "../utils/productSlice";
import { useSelector, useDispatch } from "react-redux";
import Header from "./Header";

const ProtectedRoute = () => {
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();

  const fetchAllProducts = async () => {
    try {
      //for demo ,only storing 5 resp.
      const resp = await fetch(
        "https://dummyjson.com/products?limit=5&select=id,title,price,description"
      );
      const data = await resp.json();

      dispatch(addAllProducts(data.products));
      console.log(data.products);
      console.log("done jere");

    } catch (error) {
      console.log(`problem in fetching errors`);
    }
  };

  useEffect(() => {
    if (!products) fetchAllProducts();
  }, []);

  return (
    <>
      <Header/>
      <Outlet />
    </>
  );
};

export default ProtectedRoute;
