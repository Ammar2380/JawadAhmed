import { motion } from "framer-motion";
import projectImg from "./fyp.jpg"; // place in src/assets or src/

export default function FYP() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="p-8 bg-black/60 rounded-2xl border border-[#66fcf1]/30 shadow-lg text-center max-w-3xl mx-auto"
    >
      <h3 className="text-2xl md:text-3xl font-bold text-[#66fcf1] mb-6">
        HandCode AI – Abstract
      </h3>

      {/* Image Section */}
      <div className="mb-6 flex justify-center">
        <img
          src={projectImg}
          alt="HandCode AI Project"
          className="w-64 md:w-80 rounded-xl border border-[#66fcf1]/30 shadow-lg hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Description */}
      <p className="text-gray-300 leading-relaxed text-lg">
        HandCode AI is a real-time system that recognizes and executes handwritten Python code. 
        It leverages <span className="text-[#66fcf1] font-semibold">Google Gemini 1.5</span> 
        for OCR, semantic parsing, and Pyodide for browser execution, delivering instant feedback 
        to learners and educators.
      </p>
    </motion.div>
  );
}
