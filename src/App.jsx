import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import Home from "./pages/Home/Home";
import { Contact } from "./pages/Contact/Contact";
import { Checkout } from "./pages/Checkout/Checkout";
import { About } from "./pages/About/About";
import { Wishlist } from "./pages/Wishlist/Wishlist";
import { ManageAccount } from "./pages/ManageAccount/ManageAccount";
import { Product } from "./pages/Product/Product";
import { Error404 } from "./pages/Error404/Error404";
import AllProducts from "./pages/allProducts/AllProducts";
import { WishlistProvider } from "./context/WishlistContext";
// import { Signup } from "./pages/Signup/Signup";

const App = () => {

  return (
    <BrowserRouter>
      <div className="flex flex-col sm:gap-[3rem] min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            {/* <Route path="/signup" element={<Signup />} /> */}
            <Route path="/product/:productId" element={<Product />} />
            <Route path="/AllProducts" element={<AllProducts />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/account" element={<ManageAccount />} />
            <Route path="*" element={<Error404 />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
