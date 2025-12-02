import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div>
    <h1>Welcome to Clothing Store</h1>
    <Link to="/products">Shop Now</Link>
  </div>
);

export default Home;
