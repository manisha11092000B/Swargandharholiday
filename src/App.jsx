import React from "react";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Gallery from "./Components/Gallery";
import Amenities from "./Components/Amenities";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Gallery />
      <Amenities />
      <Contact />
      <Footer />
    </>
  );
}

export default App;