import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router";
import Banner from "../Banner/Banner";
import AboutMe from "../AboutMe.jsx/AboutMe";

const Layout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Banner></Banner>
      <AboutMe></AboutMe>
      <Outlet></Outlet>
    </div>
  );
};

export default Layout;
