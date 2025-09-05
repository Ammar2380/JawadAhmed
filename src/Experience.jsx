import React from "react";
import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    role: "Millennium Fellow – Class of 2025",
    company:
      "United Nations Academic Impact & Millennium Campus Network (MCN)",
    date: "Sep 2025 – Present · 4 mos",
    location: "Global · Remote/Hybrid",
    details: [
      "Represent the Millennium Fellowship at various forums, promoting the fellowship's mission and values.",
      "Collaborate with a diverse group of changemakers to develop and implement projects aligned with the Sustainable Development Goals (SDGs).",
      "Lead initiatives focused on social, economic, and environmental impact within local and global communities.",
      "Engage with UNAI and MCN resources to enhance project effectiveness and sustainability.",
  
    ],
    skills: [
      "Leadership",
      "Sustainable Development",
      "Project Management",
      "Community Engagement",
      "Global Collaboration",
      "Advocacy",
    ],
  },
  {
    role: "Innovation and Commercialization Intern",
    company:
      "Office of Research Innovation and Commercialization · Mehran UET Jamshoro",
    date: "Jul 2025 – Present · 2 mos",
    location: "Jamshoro, Sindh, Pakistan · On-site",
    details: [
      "Working on innovation development and commercialization projects.",
      "Supporting engineering-driven business innovation.",
      "Assisting in research commercialization initiatives.",
    ],
    skills: [
      "Innovation Development",
      "Innovation Management",
      "Engineering",
      "Business Innovation",
      "Research",
      "Commercialization",
    ],
  },
  {
    role: "Member",
    company: "MUET ACM · Part-time",
    date: "May 2024 – Apr 2025 · 1 yr",
    location: "Remote",
    details: [
      "Organized technical sessions and workshops.",
      "Coordinated event planning and logistics.",
      "Volunteered in community outreach activities.",
      "Fostered professional development and networking.",
    ],
    skills: [
      "Member Relations",
      "Event Planning",
      "Workshop Coordination",
      "Community Outreach",
    ],
  },
  {
    role: "Data Scientist Intern",
    company: "Bytewise Limited",
    date: "Jun 2024 – Sep 2024 · 4 mos",
    location: "Remote",
    details: [
      "Engaged in advanced data science projects.",
      "Collaborated with industry experts.",
      "Developed innovative ML solutions.",
    ],
    skills: [
      "Statistical Analysis",
      "Machine Learning",
      "Python",
      "R",
      "SQL/NoSQL",
      "EDA",
    ],
  },
  {
    role: "Data Specialist Intern",
    company: "Verge Systems",
    date: "Feb 2024 – May 2024 · 4 mos",
    location: "Hyderabad, Sindh, Pakistan · Hybrid",
    details: [
      "Designed and maintained dashboards with Power BI & Excel.",
      "Managed ETL processes and ensured data accuracy using MySQL.",
      "Collaborated with teams to optimize workflows.",
    ],
    skills: ["SQL", "Python", "Data Visualization", "Data Management", "ETL"],
  },
  {
    role: "Data Analyst Intern",
    company: "Mehran University of Engineering and Technology",
    date: "Oct 2023 – Dec 2023 · 3 mos",
    location: "Jamshoro, Sindh, Pakistan · On-site",
    details: [
      "Worked on MUET’s Radar System database.",
      "Extracted insights to support content development initiatives.",
      "Collaborated with the content team for data-driven projects.",
    ],
    skills: [
      "SQL",
      "Research",
      "Data Visualization",
      "EDA",
      "Statistical Analysis",
    ],
  },
  {
    role: "Marketing Director",
    company: "Delta Tech Info · Full-time",
    date: "Jan 2023 – Dec 2023 · 1 yr",
    location: "Remote",
    details: [
      "Led marketing strategies and brand management.",
      "Directed promotional campaigns.",
    ],
    skills: ["Digital Marketing", "Marketing Management", "Leadership"],
  },
  {
    role: "Data Analyst Intern",
    company: "Forage (KPMG Virtual Internship)",
    date: "Jul 2023 – Aug 2023 · 2 mos",
    location: "Remote",
    details: [
      "Conducted data quality assessments.",
      "Performed customer segmentation analysis.",
      "Developed dashboards and data-driven presentations.",
    ],
    skills: ["Data Analytics", "Excel", "Data Quality Assessment", "Visualization"],
  },
  {
    role: "Radio Host Intern",
    company: "MUET FM 92.6",
    date: "Jun 2023 – Jul 2023 · 2 mos",
    location: "Jamshoro, Sindh, Pakistan · On-site",
    details: [
      "Hosted and presented on-air content.",
      "Developed strong communication and storytelling skills.",
      "Gained experience in radio broadcasting.",
    ],
    skills: ["Communication", "Public Speaking", "Radio Broadcasting"],
  },
];


function ExperienceCard({ exp, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      className="flex flex-col gap-3 p-6"
    >
      <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
      <span className="text-sm text-cyan-400">{exp.company}</span>
      <span className="text-xs text-gray-400">{exp.date} · {exp.location}</span>

      <ul className="list-disc list-inside text-sm text-gray-400">
        {exp.details.map((d, i) => (
          <li key={i}>{d}</li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 mt-2">
        {exp.skills.map((s, i) => (
          <span key={i} className="px-2 py-0.5 rounded-md text-xs bg-cyan-400/10 text-cyan-300">
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="flex flex-col items-center justify-center w-full relative px-5 md:px-10 py-16">
      {/* Side patterned rails */}
      <div className="absolute top-0 -left-4 md:-left-14 h-full w-4 md:w-14 text-cyan-500/10 bg-[size:10px_10px] [background-image:repeating-linear-gradient(315deg,currentColor_0_1px,#0000_0_50%)]"></div>
      <div className="absolute top-0 -right-4 md:-right-14 h-full w-4 md:w-14 text-blue-500/10 bg-[size:10px_10px] [background-image:repeating-linear-gradient(315deg,currentColor_0_1px,#0000_0_50%)]"></div>

      {/* Framed container */}
      <div className="border-x mx-5 md:mx-10 relative w-full">
        {/* Section Header */}
        <div className="border-b w-full p-10 md:p-14">
          <div className="max-w-xl mx-auto flex flex-col items-center gap-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">
              Experience
            </h2>
            <p className="text-gray-400 text-2xl text-center">
              My journey across internships, leadership roles, and professional experiences.
            </p>
          </div>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-x md:divide-y-0 divide-white/10">
          {EXPERIENCES.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
