import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  // const [loginData, setLoginData] = useState({
  //   email: "",
  //   password: "",
  // });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState([]);

  const validationCheck = () => {
    //basic validation checks here
    let errors = [];
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regex.test(email)) errors.push("enter valid email");

    if (password.length <= 5) errors.push("enter strong pwd");
    console.log(errors);
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let errors = validationCheck();

    if (errors.length == 0) {
      setErrorMsg([]);
      navigate("/products");
    }

    setErrorMsg(errors);
  };

  return (
    <>
      <div className="hero min-h-screen ">
        <form onSubmit={(e) => handleSubmit(e)}>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 text-xl">
            <legend className="fieldset-legend">Login</legend>

            <label className="label">Email</label>
            <input
              type="email"
              className="input"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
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
                  {errorMsg.map((err) => (
                    <div className="text-error">{err}</div>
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
