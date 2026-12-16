import { useState } from "react";
import Header from "./Header.jsx";
import { BG_IMAGE } from "./constants.js";

const Login = () => {
  const [signUpStatus, setSignUpStatus] = useState(false);
  return (
    <div name="Login">
      <Header />
      <div className="absolute">
        <img src={BG_IMAGE} alt="bg-image" />
      </div>
      <form className="relative flex flex-col justify-around items-center mx-auto left-0 right-0 top-20 w-1/4 bg-black text-white px-14 pb-14 rounded-md">
        <h1 className="font-bold text-3xl py-4">
          {signUpStatus ? "Sign Up" : "Sign In"}
        </h1>
        {signUpStatus && (
          <input
            onInvalidCapture="name"
            type="text"
            placeholder="enter your name"
            className="p-2 m-2 bg-gray-700 rounded-md w-2xs text-xs"
          />
        )}

        <input
          onInvalidCapture="email"
          type="text"
          placeholder="enter email id"
          className="p-2 m-2 bg-gray-700 rounded-md w-2xs text-xs "
        />
        <input
          id="password"
          type="password"
          placeholder="password"
          className="p-2 m-2 bg-gray-700 rounded-md w-2xs text-xs"
        />
        <button className="bg-red-600 text-white p-2 m-2 w-2xs rounded-b-md cursor-pointer">
          {signUpStatus ? "Sign Up" : "Sign In"}
        </button>
        {!signUpStatus && (
          <div className="flex pt-4">
            <p className="text-xs">New to Netflix? </p>
            <button
              className="cursor-pointer text-xs pl-2 text-blue-500"
              onClick={() => setSignUpStatus(!signUpStatus)}
            >
              Sign Up Now
            </button>
          </div>
        )}
        {signUpStatus && (
          <button
            className="cursor-pointer text-xs pl-2 text-blue-500 pt-4"
            onClick={() => setSignUpStatus(!signUpStatus)}
          >
            Click for Sign In page
          </button>
        )}
      </form>
    </div>
  );
};

export default Login;
