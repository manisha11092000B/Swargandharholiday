import React from "react";
import "./Home.css";

function Hero() {
  return (
    <div id="Home" className="hero d-flex align-items-center">
      <div className="container text-white">
        <div className="row">
          
          {/* Left Content */}
          <div className="col-md-6">
            <h1 className="hero-title">
               Comfort Stay
            </h1>

            <p className="hero-subtitle">
              Comfortable Rooms, Scenic Views & Relaxing Atmosphere in Murud.
            </p>

            <div className="mt-4">
              <a href="#Contact" className="btn btn-warning me-3 px-4">
                Book Now
              </a>

              
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;