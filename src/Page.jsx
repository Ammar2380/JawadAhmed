import { useState, useRef, useEffect } from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiKaggle } from "react-icons/si";
import { motion } from "framer-motion";

export default function Hero() {
  const [activeNumber, setActiveNumber] = useState(0);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardRefs.current.indexOf(entry.target);
            setActiveNumber(index + 1);
          }
        });
      },
      { threshold: 0.5 }
    );

    cardRefs.current.forEach((el) => el && observer.observe(el));

    return () => cardRefs.current.forEach((el) => el && observer.unobserve(el));
  }, []);

  const cards = [
    {
      title: "Entuitive Engineering",
      category: "Architecture & Engineering",
      link: "https://www.entuitiveengineering.com.au/",
      img: "https://images.ctfassets.net/fwy0yv14lkat/6341UNQt7WLNHAFO88y1Rb/d13b9f6db64ef43bd8eebd2443557abf/North_America_map_white_wall.webp",
      tags: ["Design", "Development"],
      year: "2024",
    },
    {
      title: "SOGAI™",
      category: "Technology & Arts",
      link: "https://www.sogaiart.com/",
      img: "https://images.ctfassets.net/fwy0yv14lkat/tiE4psfKJQLY5ZUH6X5Dn/3f866f01f194444f32bec03b2d681098/5.webp",
      tags: ["Design", "Development"],
      year: "2024",
    },
    // Add more cards here if needed
  ];

  const blogs = [
    {
      title: "AI in 2025: Trends & Predictions",
      excerpt: "Exploring the next wave of AI innovations and their impact on industries.",
      link: "#",
    },
    {
      title: "Building Neural Translation Systems",
      excerpt: "Step-by-step guide to creating a bilingual translation pipeline.",
      link: "#",
    },
    {
      title: "Data Visualization Best Practices",
      excerpt: "How to craft dashboards that tell compelling stories.",
      link: "#",
    },
  ];

  return (
    <section className="min-h-screen bg-black text-gray-200 font-sans">
      
      {/* Hero Quote */}
      <div className="px-8 py-20 flex flex-col justify-center items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-extrabold tracking-tight"
        >
          "The best way to predict the future is to invent it." — Alan Kay
        </motion.h1>
      </div>

      {/* Work Showcase with scroll-synced numbers */}
      <div className="grid grid-cols-12 gap-8 px-6 md:px-20 py-16">
        
        {/* Left Numbers */}
        <div className="sticky top-12 col-span-5 hidden md:flex flex-col h-fit text-[12rem] font-bold leading-[0.8] text-gray-400 opacity-80">
          <span>{activeNumber}</span>
        </div>

        {/* Right Cards */}
        <aside className="col-span-12 md:col-span-7 flex flex-col gap-16">
          {cards.map((card, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group"
            >
              <a href={card.link} target="_blank" rel="noopener noreferrer">
                <div className="relative flex aspect-square items-center justify-center overflow-clip rounded-md bg-secondary-300 p-4 sm:p-8 xl:p-16">
                  <img
                    alt="background"
                    loading="lazy"
                    className="absolute h-full w-full object-cover"
                    src={card.img}
                  />
                  <div className="z-10 aspect-[4/3] w-full overflow-clip rounded-lg">
                    <mux-player
                      autoplay
                      loop
                      muted
                      playsInline
                      preload="none"
                      className="h-full"
                    ></mux-player>
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-y-2 pt-2 lg:flex-row">
                  <div className="flex flex-col gap-y-1">
                    <span className="font-mono text-sm font-medium text-secondary-50">
                      {card.category}
                    </span>
                    <h3 className="text-2xl font-semibold text-accent-400">{card.title}</h3>
                  </div>
                  <div className="flex items-end gap-x-2 text-secondary-50">
                    {card.tags.map((tag, idx) => (
                      <span key={idx} className="tag">{tag}</span>
                    ))}
                    <span className="tag border border-secondary-50 bg-secondary-50 text-secondary-400">{card.year}</span>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </aside>
      </div>

      {/* Blogs Section */}
      <section className="bg-[#1f2833] py-16 px-6 md:px-20">
        <h2 className="text-4xl md:text-5xl font-bold text-[#66fcf1] mb-12 text-center">
          Blogs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition">
              <h3 className="text-2xl font-semibold text-accent-400 mb-2">{blog.title}</h3>
              <p className="text-gray-400 mb-4">{blog.excerpt}</p>
              <a href={blog.link} className="text-[#66fcf1] font-semibold hover:underline">
                Read More
              </a>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
