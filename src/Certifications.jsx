// src/Certifications.jsx
import React from "react";
import { motion } from "framer-motion";
import img from "./certfication.jpeg";
import img1 from "./certfication1.jpeg";
import img3 from "./certfication3.jpeg";
import img4 from "./inccst.jpeg"
import img5 from "./ibm.png"
import navtcc from "./navttcofficial_logo.jpeg"
import navtc1 from "./navtc.jpeg"
import img6 from './newcert.png'

const certifications = [
  {
    title: "Neural Networks and Deep Learning",
    issuer: "DeepLearning.AI",
    date: "Issued Aug 2025",
    grade: "93.66%",
    skills: ["Neural Networks", "Deep Learning", "Machine Learning", "AI/ML"],
    details: [
      "Built strong foundations in deep learning concepts.",
      "Trained neural networks using Python and frameworks.",
      "Learned optimization techniques and backpropagation.",
      "Achieved a high grade of 93.66%.",
    ],
    image: img6, // <-- add an image/logo for DeepLearning.AI here
  },
  {
    title: "Google AI Essentials",
    issuer: "Google Career Certificates",
    date: "Issued Jun 2025",
    id: "93G1258JYDOZ",
    link: "Coursera 93G1258JYDOZ.pdf",
    skills: [
      "AI/ML",
      "Innovation",
      "Prompt Engineering",
      "Generative AI",
      "Data Ethics",
      "Critical Thinking",
      "Strategic Thinking",
    ],
    image: img3,
  },
  {
    logo: img4,
    title:
      "Volunteer – International Conference on Computational Science and Technology (INCCST’25)",
    issuer: "MUET",
    date: "Issued Feb 2025",
    skills: ["Volunteering", "Volunteer Management"],
    image: img4,
  },
  {
    title: "LaTeX for Thesis Writing",
    issuer: "IEEE MUET Student Branch",
    date: "Issued Aug 2024",
    skills: ["LaTeX"],
    details: [
      "Mastered LaTeX basics for efficiently formatting academic documents.",
      "Learned advanced techniques like citations & cross-referencing.",
      "Explored automation features to save time.",
      "Understood best practices for structuring a thesis.",
    ],
    image: img1,
  },
  {
    logo: navtcc,
    title: "Big Data Analytics",
    issuer: "NAVTTC",
    date: "Issued Sep 2023",
    id: "B4-09386",
    skills: [
      "Data Analytics",
      "Big Data",
      "Microsoft Power BI",
      "Python",
      "Excel",
    ],
  },
  {
    title: "IBM Data Analyst Specialization",
    issuer: "Coursera",
    date: "Issued Jun 2023",
    id: "8JDFBKMYAG38",
    skills: [
      "Excel",
      "SQL",
      "Databases",
      "Python",
      "Data Visualization",
      "Problem Solving",
    ],
    image: img5,
  },
  {
    title: "Hacktoberfest Hackathon 2024",
    issuer: "AWS Cloud Club Mehran UET",
    date: "Issued Oct 2024 · Expired Oct 2024",
    image: img,
  },
];

const Certifications = () => {
  return (
    <section className="py-24 px-6 md:px-20 bg-black">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 
                 text-transparent bg-clip-text 
                 bg-gradient-to-r from-cyan-400 to-red-500">
        Licenses & Certifications
      </h2>

      <div className="grid gap-10 md:grid-cols-2">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-br from-neutral-900 to-black border border-neutral-800 rounded-2xl p-6 shadow-lg hover:shadow-[#ff3131]/40 hover:border-[#ff3131] transition"
          >
            {/* Accent corner block */}
            <div className="absolute top-0 right-0 w-12 h-12 bg-[#ff3131] clip-path-hex" />

            <div className="flex items-start gap-4">
              {cert.logo && (
                <img
                  src={cert.logo}
                  alt={cert.title}
                  className="w-14 h-14 object-contain"
                />
              )}
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {cert.title}
                </h3>
                <p className="text-sm text-gray-400">{cert.issuer}</p>
                <p className="text-xs text-gray-500">{cert.date}</p>
                {cert.id && (
                  <p className="text-xs text-gray-500 mt-1">
                    Credential ID:{" "}
                    <span className="text-gray-300">{cert.id}</span>
                  </p>
                )}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    className="text-[#ff3131] text-sm underline mt-1 inline-block"
                  >
                    Show credential
                  </a>
                )}
              </div>
            </div>

            {cert.skills && (
              <div className="flex flex-wrap gap-2 mt-4">
                {cert.skills.map((s, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-full bg-neutral-800 text-gray-300 border border-neutral-700"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}

            {cert.details && (
              <ul className="list-disc text-gray-400 text-sm mt-3 ml-5 space-y-1">
                {cert.details.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            )}

            {cert.image ? (
  <img
    src={cert.image}
    alt={cert.title}
    className="mt-4 rounded-lg border border-neutral-800 shadow-md"
  />
) : (
  <div className="mt-4 h-100 flex items-center justify-center rounded-lg border border-dashed border-neutral-700 text-gray-500 text-sm">
    No certificate preview available
  </div>
)}

          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
