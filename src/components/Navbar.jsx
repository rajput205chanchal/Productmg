
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="h-14 bg-teal-700 text-white  flex px-10 items-center justify-between">
      <h1 className=" text-xl">Navbar</h1>
      <ul className=" flex items-center gap-5">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/Product">Product</Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;