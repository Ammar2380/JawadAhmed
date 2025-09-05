import React, { useState, useEffect } from "react";
import Data from "./Data"; // make sure Data is imported
import TextPressure from "./TextPressure"; // make sure TextPressure is imported
import img from "./your-image.png"; // replace with your image path

const Hero = () => {




  return (
    <>
    <section>

   
      <div
        style={{ position: "relative", height: "500px" }}
        className="bg-black overflow-hidden"
      >
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <Data />
        </div>


        {showTextPressure && (
          <div
            style={{ position: "relative", zIndex: 1 }}
            className={`flex justify-center items-center h-full transition-opacity duration-1000 ease-out ${
              showTextPressure ? "opacity-100" : "opacity-0"
            }`}
          >
            
          </div>
        )}
      </div>

      <div className="flex justify-center items-center relative bg-black m-0">
        <img
          className={`h-120 absolute md:bottom-4 bottom-1 z-20 transform transition-all duration-1000 ease-out ${
            showImage
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
          src={img}
          alt=""
        />

        <a
          href=""
          className={`menu-item font-semibold rounded-full relative bottom-2 md:bottom-5 right-14 z-40 text-xs px-2 py-2 border uppercase text-white bg-black border-purple border-gray-800 transform transition-all duration-1000 ease-out ${
            showImage
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          Download Resume
        </a>
      </div>
      
       </section>
    </>
  );
};

export default Hero;
