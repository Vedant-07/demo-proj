import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { useSelector, useDispatch } from "react-redux";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  //for dev. phase correct names are hardcoded here, in prod env we would remove this
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [errorMsg, setErrorMsg] = useState([]);

  const loginUser = async () => {
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username,
          password: password,
          expiresInMins: 10, // optional, defaults to 60
        }),
      });
      const data = await res.json();

      if (data?.accessToken?.length > 0) {
        setUsername("");
        setPassword("");
        setErrorMsg([]);
        dispatch(addUser(data));
        localStorage.setItem("jwt-secret", data.accessToken);
        navigate("/products");

        return;
      }

      if (data?.message) setErrorMsg([data.message]);
    } catch (e) {
      console.error(e.message); //just for checking the error on client side
    }
  };

  const validationCheck = () => {
    //basic validation checks here
    let errors = [];
    if (username.length === 0) errors.push("please enter username");
    if (password.length === 0) errors.push("please enter a pwd");
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let errors = validationCheck();
    setErrorMsg(errors);
    if (errors.length == 0) loginUser();
  };

  return (
    <>
      <div className="hero min-h-screen ">
        <form onSubmit={(e) => handleSubmit(e)}>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 text-xl">
            <legend className="fieldset-legend">Login</legend>

            <label className="label">Name</label>
            <input
              type="text"
              className="input"
              placeholder="name"
              onChange={(e) => setUsername(e.target.value)}
              value={username}
            />

            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />

            {errorMsg && errorMsg.length > 0 && (
              <div className="text-sm mt-4 border border-error p-3">
                <div className="text-center ">Please fix the following</div>
                <div className="mt-2">
                  {errorMsg.map((err, k) => (
                    <div className="text-error" key={k}>
                      {err}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
        </form>
      </div>
    </>
  );
};

export default Login;
