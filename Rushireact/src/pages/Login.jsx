import React, { useEffect } from "react";
import { logPageVisit } from "../utils/logger";

const Login = () => {
  useEffect(() => {
    logPageVisit("Login");
  }, []);

  return <h1>Login to Your Account</h1>;
};

export default Login;
