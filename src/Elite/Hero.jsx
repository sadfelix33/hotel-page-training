import React from "react";
import { MdAccountCircle } from "react-icons/md";
import "../index.css";

const Hero = () => {
  return (
    <>
      {/* ===== Navbar ===== */}
      <nav className="Navbar">
        <h2 className="logo">Elite</h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">Suites</a></li>
          <li><a href="#services">Dining</a></li>
          <li><a href="#contact">Amenities</a></li>
        </ul>

        <div className="cta">
          <a href="#signup">Book Now</a>
        </div>

        <MdAccountCircle size={30} color="black" className="icon-user"/>
      </nav>
 
      {/* ===== Hero Section ===== */}
      <section className="hero-lower">
        <div className="overlay"></div>
        <div className="text ">
            <h1>Welcome to Hotel Elite</h1>
        <p>
          Your journey to excellence starts when the<br></br> bird flies, 
          and the story begins,ever before and <br></br> since then everywhere make sense .
        </p></div>

        {/*he*/}
        <div className="hero-wrapper">
          {/* Card Section */}
          <div className="card">
            <div className="card-item">
              <p >Check-in Date</p>
              <div className="number">400+</div>
            </div>
            <div className="card-item">
              <p >Check-out</p>
              <div className="number">400+</div>
            </div>
            <div className="card-item">
              <p >Guests</p>
              <div className="number">4</div>
            </div>
          </div>

          {/* Buttons Section */}
          <div className="hero-button">
            <button className="check">Check Availability</button>
            <button className="sign-in">Sign In</button>
          </div>
          
        </div>
        
      </section>
   {/* <section>
   <div>
    <p className="sub-text">From modern deluxe apertment to a spacious <br></br> Executive Suites,every stay includes low price <br />
     bedding ,high speed wifi and a stunning views.</p>
   </div>

   </section> */}
   

    </>
  );
};

export default Hero;
