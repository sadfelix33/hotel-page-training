import React from "react";
import { MdAccountCircle } from "react-icons/md";
import { HiMenu, HiX } from "react-icons/hi";
import { useState } from "react";
import "../index.css";

const Hero = () => {
const [setOpen, setIsOpen]=useState(false);

  return (
    <>
      {/* ===== Navbar ===== */}
      <nav className="Navbar">
        <h2 className="logo">Elite</h2>

        <ul className={`nav-links ${setOpen ? "open" : ""}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">Suites</a></li>
          <li><a href="#services">Dining</a></li>
          <li><a href="#contact">Amenities</a></li>
        </ul>

        <div className="cta">
          <a href="#signup">Book Now</a>
        </div>

        <MdAccountCircle size={30} color="black" className="icon-user"/>

         <div className="menu-toggle" onClick={() => setIsOpen(!setOpen)}>
                {setOpen ? <HiX size={25}/> : <HiMenu size={27} />}
            </div>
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
   
   

    </>
  );
};

export default Hero;
