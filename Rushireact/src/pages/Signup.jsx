import React, { useEffect } from "react";
import { logPageVisit } from "../utils/logger";

const Signup = () => {
  useEffect(() => {
    logPageVisit("Signup");
  }, []);

  return <h1>Create a New Account</h1>;
};

export default Signup;
