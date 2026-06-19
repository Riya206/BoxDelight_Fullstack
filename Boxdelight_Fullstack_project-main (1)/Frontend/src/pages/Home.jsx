import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

const Home = () => {
  useEffect(() => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
};

export default Home;
