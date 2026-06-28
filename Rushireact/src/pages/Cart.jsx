import React, { useEffect } from "react";
import { logPageVisit } from "../utils/logger";

const Cart = () => {
  useEffect(() => {
    logPageVisit("Cart");
  }, []);

  return <h1>Your Shopping Cart</h1>;
};

export default Cart;

