import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SingleProductPage from "./pages/SingleProductPage";

const App = () => {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/product/:id" element={<SingleProductPage/>} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
};

export default App;
