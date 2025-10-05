import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Womens_collection from "./pages/Womens_collection";

const App = () => {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/womens" element={<Womens_collection/>} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
};

export default App;
