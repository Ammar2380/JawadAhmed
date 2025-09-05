import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiKaggle } from "react-icons/si";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import img from "./bg1.jpeg";
import { Link } from "react-router-dom";
import FYP from './FYP.jsx'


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

    return () =>
      cardRefs.current.forEach((el) => el && observer.unobserve(el));
  }, []);

  const blogs = [
    {
      title: "AI in 2025: Trends & Predictions",
      excerpt:
        "Exploring the next wave of AI innovations and their impact on industries.",
      link: "#",
    },
    {
      title: "Screen Time and Kids: A Machine Learning Story Worth Telling",
      link: "https://medium.com/@jawadcomputer13",
    },
    {
      title: "Data Visualization Best Practices",
      excerpt: "How to craft dashboards that tell compelling stories.",
      link: "#",
    },
  ];
  

  const cards = [
  
    {
      title: "Machine Learning & Predictive Analytics",
      description:
        "End-to-end pipelines from data cleaning → modeling → evaluation → deployment.",
    },
    {
      title: "Data Visualization & Storytelling",
      description:
        "Power BI/Matplotlib dashboards turning raw data into actionable insights.",
    },
    {
      title: "Tools",
      description:
        "Python, SQL, scikit-learn, TensorFlow, PyTorch, Hugging Face, Power BI, LangChain, Streamlit, Git.",
    },

    {
      title: "Programming & Tools",
      description: `Languages: Python, HTML, CSS
Libraries/Frameworks: Pandas, NumPy, Transformers, LangChain
Tools: Excel, Git, Streamlit, Gradio, Jupyter, FastAPI, MySQL`,
    },
    {
      title: "Specialties",
      description: `NLP: translation, summarization, chatbots
Classic ML: classification, clustering
Time-series & analytics
Basic RAG/LLM apps
ETL & reporting`,
    },
      {
  title: "Certifications",
  description:
    "Industry-recognized certifications validating expertise in AI, Data Science, and emerging technologies.",
  button: (
    <Link
      to="/certifications"
      className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-black bg-[#66fcf1] rounded-lg hover:bg-[#45e0d8] transition-all duration-300"
    >
      View Certifications →
    </Link>
  ),
}

    
  ];

  return (
    <section className="min-h-screen bg-[#1d1c1db3] rounded-t-2xl text-gray-200
    px-8 py-20 flex flex-col justify-center items-center
    w-[410px] xs:w-[375px] smx:w-[425px] md:w-full
  ">
     
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl font-extrabold text-center tracking-tight"
      >
        Jawad Ahmed
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-4 text-lg md:text-2xl text-center text-gray-400"
      >
        Data Scientist | AI & Machine Learning Enthusiast
      </motion.h2>

     
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex space-x-10  mt-6 justify-center text-2xl"
      >
        <a
          href="https://github.com/hassanjawad1"
          target="_blank"
          className="hover:text-[#66fcf1] transition"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/jawad-ahmed-16130b220/"
          target="_blank"
          className="hover:text-[#66fcf1] transition"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://kaggle.com"
          target="_blank"
          className="hover:text-[#66fcf1] transition"
        >
          <SiKaggle />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          className="hover:text-[#66fcf1] transition"
        >
          <FaTwitter />
        </a>
      </motion.div>

    
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-10 text-center text-gray-400 italic max-w-3xl mx-auto"
      >
        "The best way to predict the future is to invent it." — Alan Kay
      </motion.p>

   
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-16 flex flex-wrap justify-center gap-6 max-w-5xl mx-auto"
      >
        {[
          { num: "1+", text: "Years Experience" },
          { num: "8+", text: "Projects Shipped" },
          { num: "5+", text: "Dashboards Delivered" },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-[#111] border border-[#66fcf1]/30 p-6 rounded-2xl flex-1 min-w-[200px] text-center hover:shadow-[0_0_25px_#66fcf1] transition"
          >
            <h4 className="text-3xl font-bold text-[#66fcf1]">{stat.num}</h4>
            <p className="text-gray-400">{stat.text}</p>
          </div>
        ))}
      </motion.div>

 
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mt-16 flex justify-center"
      >
        <a
          href="mailto:jawadcomputer13@gmail.com"
          className="inline-block px-8 py-4 bg-[#66fcf1] text-black font-bold rounded-xl shadow-lg hover:scale-105 transition"
        >
          Let’s Build Something Useful
        </a>
      </motion.div>

      <div className="grid grid-cols-12 gap-8 px-4 md:px-20 py-24 bg-[#000000] rounded-xl mt-20">
        <div className="sticky top-16 col-span-12 md:col-span-5 hidden md:flex flex-col h-fit text-[10rem] lg:text-[12rem]  leading-[0.8] text-gray-400  select-none">
          <span className="font-mono ">0{activeNumber}</span>
        </div>

        <aside className="col-span-12 md:col-span-7 flex flex-col justify-center relative gap-12 ">
          {cards.map((card, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group relative rounded-2xl overflow-hidden border-2 flex  items-center border-stone-700 bg-stone-900/70 backdrop-blur-md p-9 shadow-lg hover:border-[#66fcf1] hover:shadow-[#66fcf1]/30 transition duration-500"
            >
           <div className="h-100 w-100 bg-black  flex flex-col justify-center items-center text-center p-6  shadow-lg">
  <h3 className="text-2xl md:text-3xl font-bold text-gray-100 group-hover:text-[#66fcf1] transition">
    {card.title}
  </h3>
  <p className="text-gray-200 text-xl mt-4 whitespace-pre-line">
    {card.description}
  </p>
  {card.button && <div className="mt-4">{card.button}</div>}

</div>

            </div>
          ))}
        </aside>
      </div>


   <section className="relative w-full max-w-7xl mx-auto py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 mt-12 md:mt-20 rounded-3xl bg-gradient-to-b from-[#06090e] via-[#000000] to-[#0f172a] border border-[#66fcf1]/40 shadow-[0_0_30px_#66fcf1]/40">
  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-[#66fcf1] mb-8 sm:mb-10 md:mb-12 drop-shadow-lg">
    Final Year Project – HandCode AI
  </h2>

  <p className="text-gray-300 text-base sm:text-lg md:text-xl max-w-4xl text-center mx-auto leading-relaxed mb-8 sm:mb-10 md:mb-12 px-2">
    HandCode AI bridges the gap between handwritten code and digital execution. 
    It uses <span className="text-[#66fcf1] font-semibold">multimodal AI, OCR, and Pyodide</span> 
    to recognize handwritten Python and run it instantly — making coding education smarter, 
    faster, and more inclusive.
  </p>

  <div className="flex justify-center">
    <FYP />
  </div>

  <div className="flex justify-center mt-8 sm:mt-10 md:mt-12">
    <a
      href="https://github.com/Ammar2380/jawadahmedp"
      target="_blank"
      className="px-6 sm:px-8 py-3 sm:py-4 bg-[#66fcf1] text-black font-bold rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
    >
      View Project on GitHub
    </a>
  </div>
</section>


      <section className="py-24 px-6 md:px-20 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 rounded-3xl mt-20">
        <h2 className="text-4xl md:text-5xl font-mono text-center text-[#66fcf1] mb-16">
          Latest Blogs
        </h2>

        <aside className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {blogs.map((blog, i) => (
            <div
              key={i}
              className="relative bg-stone-800/60 backdrop-blur-md border border-stone-700 rounded-2xl shadow-lg overflow-hidden group hover:border-[#66fcf1] hover:shadow-[#66fcf1]/30 transition duration-500"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={img}
                  alt={blog.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-6 flex flex-col justify-between h-52">
                <div>
                  <h3 className="text-xl font-bold text-gray-100 group-hover:text-[#66fcf1] transition">
                    {blog.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-2 line-clamp-3">
                    {blog.excerpt}
                  </p>
                </div>

                <a
                  href={blog.link}
                  className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#66fcf1] border border-[#66fcf1] rounded-lg hover:bg-[#66fcf1] hover:text-black transition-all duration-300"
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </aside>
      </section>



      
    </section>


          
  );
}
