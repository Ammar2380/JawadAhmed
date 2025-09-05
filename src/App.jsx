// App.js
import React, { useState, useEffect } from "react";
import "./App.css";
import Data from "./Data";
import img from "./picmain.jpg";
import TextPressure from "./TextPressure";
import Project from "./Project";
import { Routes, Route } from "react-router-dom";
import About from "./About";
import Mainpage from "./Mainpage";
import Navbar from "./Navbar";
import Contact from "./Contact";
import Research_Paper from "./Research_Paper"; 
import Certifications from "./Certifications";


const App = () => {
  const [toggle, setToggle] = useState(false);

  const [showTextPressure, setShowTextPressure] = useState(false);
  const [showImage, setShowImage] = useState(false);

  const toggleMobileMenu = () => {
    setToggle(!toggle);
  };

  useEffect(() => {
    const textPressureTimer = setTimeout(() => {
      setShowTextPressure(true);
    }, 2500);

    const imageTimer = setTimeout(() => {
      setShowImage(true);
    }, 2000);

    return () => {
      clearTimeout(textPressureTimer);
      clearTimeout(imageTimer);
    };
  }, []);

  return (
    <>
    <div className="flex justify-center items-center w-full rounded-2xl sticky top-0 md:m-0 ml-2 z-50 bg-black/60 backdrop-blur">
  <Navbar />
</div>


      <Routes>
   
        <Route
          path="/"
          element={
            <main>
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
                    <TextPressure
                      text="DATA!"
                      flex={true}
                      alpha={false}
                      stroke={false}
                      width={false}
                      weight={false}
                      italic={true}
                      textColor="#36454F"
                      strokeColor="#ff0000"
                      minFontSize={100}
                    />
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
  href="Jawad_Resume_AI.pdf"
  download
  className={`menu-item font-semibold rounded-full relative bottom-2 md:bottom-5 right-14 z-40 text-xs px-2 py-2 border uppercase text-white bg-black border-purple border-gray-800 transform transition-all duration-1000 ease-out ${
    showImage ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
  }`}
>
  Download Resume
</a>

              </div>
 <div className="flex justify-center items-center w-full">

              <Mainpage />
 </div>
            </main>
          }
        />

        {/* About Page */}
        <Route path="/about" element={<About />} />

        {/* Work/Projects Page */}
        <Route path="/work" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/research" element={<Research_Paper />} />
           <Route path="/certifications" element={<Certifications />} />
      </Routes>
    </>
  );
};

export default App;
