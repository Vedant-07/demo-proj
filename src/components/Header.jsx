import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeAllProducts } from "../utils/productSlice";
import { removeUser } from "../utils/userSlice";

const Header = () => {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);

  const handleLogOut = () => {
    dispatch(removeAllProducts());
    dispatch(removeUser());

    localStorage.removeItem("jwt-secret");
  };

  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <Link to="/products">
            {" "}
            <div className="btn btn-ghost text-xl">Product Store</div>{" "}
          </Link>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            {/* link to about page can be made here */}
            {user && user?.firstName?.length > 0 && (
              <li>
                <Link to="#">Welcome {user.firstName}</Link>
              </li>
            )}

            <li>
              <Link to="/records">Prod. mgmt</Link>
            </li>
            <li>
              <Link to="/" onClick={handleLogOut}>
                Logout
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;
