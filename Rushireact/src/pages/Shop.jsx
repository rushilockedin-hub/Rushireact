
import React, { useEffect } from "react";
import { logPageVisit } from "../utils/logger";

const Shop = () => {
  useEffect(() => {
    logPageVisit("Shop");
  }, []);

  return <h1>Shop Our Products</h1>;
};

export default Shop;
