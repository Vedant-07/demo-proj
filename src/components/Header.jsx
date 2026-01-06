import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const handleLogOut = () => {
    localStorage.removeItem("jwt-secret");
  };

  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <Link to="/">
            {" "}
            <div className="btn btn-ghost text-xl">Product Store</div>{" "}
          </Link>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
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
