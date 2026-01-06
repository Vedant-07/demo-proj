import React from "react";
import { useEffect } from "react";
import { Outlet } from "react-router";
import { addAllProducts, removeAllProducts } from "../utils/productSlice";
import { useSelector, useDispatch } from "react-redux";
import Header from "./Header";
import { useNavigate } from "react-router-dom";
import { addUser, removeUser } from "../utils/userSlice";

const ProtectedRoute = () => {
  const products = useSelector((state) => state.products);
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const fetchAllProducts = async () => {
    try {
      //for demo ,only storing 5 resp.
      const resp = await fetch(
        "https://dummyjson.com/products?limit=5&select=id,title,price,description"
      );
      const data = await resp.json();

      dispatch(addAllProducts(data.products));
    } catch (error) {
      console.log(`problem in fetching prods`);
    }
  };

  const fetchCurrentUser = async () => {
    try {
      const accessToken = localStorage.getItem("jwt-secret");

      /* providing accessToken in bearer */
      const res = await fetch("https://dummyjson.com/auth/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      const data = await res.json();

      if (data?.message === "Token Expired!") {
        alert("Session expired,log in again");
        dispatch(removeUser());
        dispatch(removeAllProducts());
        localStorage.removeItem("jwt-secret");
        navigate("/login");
        return;
      }

      data.accessToken = accessToken;
      dispatch(addUser(data));
    } catch (error) {
      console.error("problem while fetching users");
    }
  };

  useEffect(() => {
    if (!user || user?.length === 0) fetchCurrentUser();
    if (!products || products.length ===0) fetchAllProducts();
  }, []);

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default ProtectedRoute;
