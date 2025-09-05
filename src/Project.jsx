import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Experiece from './Experience.jsx'
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiKaggle } from "react-icons/si";
import Hackathons from "./Hackathon.jsx";
import Certifications from "./Certifications.jsx";
import p1 from "./project (1).jpg";
import p2 from "./project (2).jpg";
import p3 from "./project (3).png";
import p4 from "./project (4).jpg";
import p5 from "./project (5).jpg";
import p6 from "./project (6).jpg";
import p7 from "./project (7).jpg";
import p8 from "./project (8).jpg";

const AI_PROJECTS = [
  {
    id: "ai-1",
    title: "Neural English to Sindhi Translator",
    blurb: "Built an English–Sindhi translator using NMT and rule-based lookup.",
    tag: "Classification",
    image: p1,
    link: "https://github.com/hassanjawad1/AI-Projects/tree/main/English_to_Sindhi_Dictionary",
  },
  {
    id: "ai-2",
    title: "AI Chatbot Agents",
    blurb: "Streamlit chatbot using Groq/OpenAI models with prompt tuning.",
    tag: "NLP",
    image: p3,
    link: "https://github.com/hassanjawad1/Gen-AI-Projects",
  },
  {
    id: "ai-3",
    title: "Anime Movie Recommender using LLMs",
    blurb: "Recommendation engine built with LLMs and Gradio.",
    tag: "Recommendation",
    image: p4,
    link: "https://github.com/hassanjawad1/AI-Projects/tree/main/Anime%20Movie%20Recommender%20using%20LLMs",
  },
  {
    id: "ai-4",
    title: "AI Scientific Paper Summarizer",
    blurb: "Summarizes research PDFs using HuggingFace pipelines.",
    tag: "Summarization",
    image: p2,
    link: "https://github.com/hassanjawad1/AI-Projects/tree/main/AI%20Scientific%20Paper%20Summarizer%20%26%20Explainer",
  },
];

const DATA_PROJECTS = [
  {
    id: "data-1",
    title: "Election Dashboard in Power BI",
    blurb: "Election dashboard with graphs, KPIs, and slicers for provinces.",
    tag: "Classification",
    image: p5,
    link: "https://github.com/yourusername/election-dashboard",
  },
  {
    id: "data-2",
    title: "HR Dashboard in Power BI",
    blurb: "HR dashboard with slicers, graphs, and KPIs.",
    tag: "Forecasting",
    image: p6,
    link: "https://github.com/yourusername/hr-dashboard",
  },
  {
    id: "data-3",
    title: "Maven Pizza Dashboard in Power BI",
    blurb: "Pizza sales dashboard for Maven Analytics challenge.",
    tag: "Analysis",
    image: p7,
    link: "https://github.com/hassanjawad1/Maven-Pizza-PowerBI",
  },
  {
    id: "data-4",
    title: "Sales Dashboard in Power BI",
    blurb: "Sales dashboard with slicers, graphs, and KPIs.",
    tag: "Clustering",
    image: p8,
    link: "https://github.com/hassanjawad1/powerBi-Sales-Dashboard",
  },
];

// ProjectCard
function ProjectCard({ project, delay }) {
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.03 }}
      className="projects-card bg-gradient-to-br from-gray-900 to-black 
                 border border-white/10 shadow-lg hover:shadow-cyan-500/40 
                 rounded-2xl overflow-hidden flex flex-col justify-between 
                 transition-all duration-300 relative"
    >
      {/* Divider top */}
      <span className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500/60 to-blue-600/60" />

      <div className="p-5 flex-1 flex flex-col">
        <span className="inline-block text-xs font-semibold text-cyan-400 bg-cyan-400/10 rounded-md px-2 py-0.5 mb-3 w-fit">
          {project.tag}
        </span>
        <h3 className="text-lg font-bold text-white">{project.title}</h3>
        <p className="mt-1 text-sm text-gray-400 flex-1">{project.blurb}</p>
        <div className="h-52 w-full mt-4 overflow-hidden rounded-md border border-white/10">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500"
          />
        </div>
      </div>

      {/* Divider bottom */}
      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600/60 to-cyan-500/60" />

      {/* Button */}
      <div className="p-5">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center py-2 text-sm font-semibold rounded-lg 
          bg-gradient-to-r from-cyan-500 to-blue-600 
          text-white shadow-md hover:shadow-cyan-500/40 
          hover:scale-105 transition"
          >
          View Project
        </a>
      </div>
    </motion.li>
  );
}

// Main Section
export default function ProjectsSection() {
  const [tab, setTab] = useState("AI");
  const displayed = tab === "AI" ? AI_PROJECTS : DATA_PROJECTS;

  return (
    <section className="bg-black min-h-screen px-6 py-12 flex flex-col items-center relative overflow-hidden">
      {/* Side Decorations */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-cyan-500/40 via-transparent to-blue-600/40" />
      <div className="absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-blue-600/40 via-transparent to-cyan-500/40" />

      {/* Tabs */}

   
      <div
      
        role="tablist"
        className="relative mb-10 inline-flex w-full max-w-md rounded-xl p-1 bg-white/10"
        >
        <button
          role="tab"
          aria-selected={tab === "AI"}
          onClick={() => setTab("AI")}
          className={`flex-1 rounded-lg px-4 py-2 text-sm md:text-base font-medium transition
            ${tab === "AI" ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white" : "text-white/70 hover:text-white"}`}
            >
          AI Projects
        </button>
        <button
          role="tab"
          aria-selected={tab === "DATA"}
          onClick={() => setTab("DATA")}
          className={`flex-1 rounded-lg px-4 py-2 text-sm md:text-base font-medium transition
            ${tab === "DATA" ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white" : "text-white/70 hover:text-white"}`}
            >
          Data Analysis
        </button>
      </div>

      {/* Projects Grid */}
      <ul className="projects-grid grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-5xl relative">
        <AnimatePresence mode="wait">
          {displayed.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={i * 0.1} />
          ))}
        </AnimatePresence>
      </ul>
         

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-10 flex items-center justify-center gap-3 text-sm text-gray-400"
      >
        <span className="h-px w-8 bg-white/20" />
        Showing {displayed.length} projects — switch category to see more
        <span className="h-px w-8 bg-white/20" />
      </motion.div>
          {/* Hackathons Section */}
<section className="w-full max-w-5xl mt-20">
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 
                 text-transparent bg-clip-text 
                 bg-gradient-to-r from-cyan-400 to-blue-500">
    Hackathons
  </h2>
  <div className="relative border-l border-white/10 pl-6 space-y-10">
    <Hackathons />
  </div>

  
</section>
      <Experiece />

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex space-x-20 mt-6 justify-center text-2xl"
      >
        <a
          href="https://github.com/hassanjawad1"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-[#66fcf1] transition"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/jawad-ahmed-16130b220/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-[#66fcf1] transition"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://kaggle.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-[#66fcf1] transition"
        >
          <SiKaggle />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-[#66fcf1] transition"
        >
          <FaTwitter />
        </a>
      </motion.div>
    </section>
  );
}
