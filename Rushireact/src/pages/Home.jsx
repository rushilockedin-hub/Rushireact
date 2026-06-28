import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductCard from "../components/Productcard";
import Footer from "../components/footer";
const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <section className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* Example product cards */}
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </section>
      <Footer />
    </>
  );
};

export default Home;
