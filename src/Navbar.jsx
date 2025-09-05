import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);

  const toggleMobileMenu = () => {
    setToggle(!toggle);
  };

  return (
   <nav
  className="
    sticky top-0 z-50 
    bg-opacity-60 bg-black backdrop-blur
    h-14 md:h-18 flex items-center justify-between px-6 py-3
    w-full border border-white/60
    rounded-2xl md:rounded-b-2xl md:rounded-t-none 
  "
>
      
      <h2 className="text-stone-300 font-bold text-xl tracking-wide">
        Jawad Ahmed
      </h2>

      {/* Desktop Menu */}
      <ul className="hidden md:flex text-sm font-medium items-center space-x-8">
        {[
          { name: "Home", path: "/" },
          { name: "Research Papers", path: "/research", special: true },
          { name: "Work", path: "/work" },
          { name: "About Me", path: "/about" },
          { name: "Contact", path: "/contact" },
        ].map((item, index) => (
          <li key={index}>
            {item.special ? (
              <Link
                to={item.path}
                className="px-5 py-2 rounded-full text-xs font-semibold border border-gray-700 text-white hover:bg-gray-700 hover:text-white transition-all"
              >
                {item.name}
              </Link>
            ) : (
              <Link
                to={item.path}
                className="relative text-neutral-200 hover:text-white transition-all after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-gray-200 hover:after:w-full after:transition-all after:duration-300"
              >
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ul>

      <div className="md:hidden">
        <button onClick={toggleMobileMenu}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

 
      <AnimatePresence>
        {toggle && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="
              z-50 md:hidden fixed top-16 left-0 
              flex flex-col items-center 
              bg-black/90 w-full rounded-b-xl 
              px-6 py-5 gap-4
            "
            role="menu"
          >
            {[
              { name: "Home", path: "/" },
              { name: "Research Papers", path: "/research", special: true },
              { name: "Work", path: "/work" },
              { name: "About Me", path: "/about" },
              { name: "Contact", path: "/contact" },
            ].map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className={`w-full text-center py-2 text-sm font-medium rounded-lg transition-all ${
                  item.special
                    ? "bg-gray-700 text-white hover:bg-gray-900"
                    : "text-white hover:text-white-400"
                }`}
                onClick={() => setToggle(false)}
              >
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
