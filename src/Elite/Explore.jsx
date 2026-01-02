import React from "react";
// import { MdAccountCircle } from "react-icons/md";
import "../index.css";
  import { FaRegHeart ,FaArrowUp} from "react-icons/fa";
 

const Explore =()=>{
    return(
  <>

   <div className="heading">
    <h1>Explore Our signature rooms</h1>
    <p className="sub-text">From modern deluxe apertment to a spacious <br></br> Executive Suites,every stay includes low price <br />
     bedding ,high speed wifi and a stunning views.</p>
   </div>
   
   <section className="Explore">
      <div className="explore-images">
      <img src=".//asset/download (3).jpeg" alt="" />
      <FaRegHeart className="heart-icon" />
      </div>
      <div className="explore-images">
        <img src=".//asset/room-images (3).jpeg" alt="" />
        <FaRegHeart className="heart-icon" />
      </div>
      <div className="explore-images">
        <img src=".//asset/room-images (2).jpeg" alt="" />
        <FaRegHeart className="heart-icon" />
      </div>
      <div className="explore-images">
        <img src=".//asset/room-images (1).jpeg" alt="" />
        <FaRegHeart className="heart-icon" />
        </div>
      
   </section>
   <div className="heading-2">
    <h1>Fine Dinning & <h3>Exceptional Amenities</h3></h1><br/>
    <p className="sub-text-2">From modern deluxe apertment to a spacious <br></br> Executive Suites,every stay includes low price <br />
     bedding ,high speed wifi and a stunning views.</p>
   </div>
   <div className="cards-option">
   <div className="options">
    <div className="cardss">
      <h2>Lounge</h2>
      <p>Breakfast,lunch,Dinner</p>
    </div>
    
    <div className="cardss">
       <h2>Spa</h2>
      <p>Relax,decoration</p>
      </div>

    <div className="cardss"> 
      <h2>Fitness</h2>
      <p>Open 24/7</p>
      </div>

    <div className="cardss-1">
       <h2>Infinity pool</h2>
      <p>City sky vision</p>
      </div>
   </div>
  <div className="option-2">
 <div className=" p-and-icon ">
   <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, ut iste quasi mollitia veritat</p>

   <div className="icon-wrapper">
      <FaArrowUp className="rotated-icon" />
    </div>
   </div>
 <img src="https://www.bhg.com/thmb/O308V5FawLSwluNQ8K1RHHtIW1I=/1244x0/filters:no_upscale():strip_icc()/modern-bedroom-neutrals-gold-sconces-7bLa8Fz-4H883NnY4KOJvi-261ce61898a340ff9cf6352ba1744ab7.jpg" alt="image-2" />
  </div>
   </div>
   
    <div className="footer">
       <div className=" p-and-icon2 ">
       <div><h2>Inspired Hospitality</h2>
   <p className="hospitality">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, ut iste quasi mollitia veritat okay and another an dot iof people an di donnt know</p></div>

   <div className="icon-wrapper">
      <FaArrowUp className="rotated-icon" />
    </div>
    </div>
      <hr/>
      <div className="footer-lower">
        <div className="footer-left">
        <h2>Hotel Elite</h2>
        <p className="elite-footer">Note that the development build is not optimized.</p>
        <p>webpack compiled</p>
         <p>webpack compiled | webpack compiled | webpack compiled</p>
        </div>
        <div className="footer-right">

        </div>
      </div>
   </div>
  
  </>

    )
}
export default Explore;