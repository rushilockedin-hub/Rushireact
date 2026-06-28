import React, { useEffect } from "react";
import { logPageVisit } from "../utils/logger";

const Checkout = () => {
  useEffect(() => {
    logPageVisit("Checkout");
  }, []);

  return <h1>Checkout Page</h1>;
};

export default Checkout;
