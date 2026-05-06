import React from "react";
import "./About.css";
import BG from "../assets/image/bg.jpg";

function About() {
  return (
    <div id="about" className="about-section">
      <div className="container">
        <div className="row align-items-center">

          {/* 📸 Image */}
          <div className="col-md-6 mb-4">
            <img
              src={BG}
              alt="PG Room"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* 📝 Content */}
          <div className="col-md-6 text-white">
            <h2 className="about-title mb-3">About Swar gandhar holiday</h2>

            <p>
            Stay close to nature, relax by the beach, and enjoy unforgettable moments at our cozy homestay in Murud.
              </p><p>
              Nestled in the serene surroundings of Murud, our homestay at Donde Tarf Nandgaon offers the perfect escape from busy city life. Just a short distance from pristine beaches, this peaceful retreat combines comfort, simplicity, and natural beauty. Whether you're planning a family vacation, a romantic getaway, or a weekend trip with friends, our homestay promises a refreshing and memorable experience.
            </p>

        

            
          </div>

        </div>
      </div>
    </div>
  );
}

export default About;