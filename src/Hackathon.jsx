const hackathons = [
  {
    year: "2024",
    title: "HacktoberFest-Hackathon",
    desc: "Contributed to multiple open-source projects during Hacktoberfest — merged PRs in data science and web dev repos.",
    link: "https://github.com/hassanjawad1/HacktoberFest-Hackathon", 
  },
 {
  year: "2025",
  title: "Co_Creator GPT-5 hackthon",
  desc: "Built EcoTrack, an AI-powered sustainability assistant at lablab.ai Hackathon. Developed the chatbot system to deliver real-time eco-friendly tips, rewards, and voice-based interaction in just one week with a global team.",
  link: "https://github.com/yourusername/ecotrack-hackathon",
},
{
  year: "2025",
  title: "NeuraVia Hacks 2025",
  desc: "Developed an AI Disease Predictor that provides early health insights based on symptoms. Contributed to UI design, AI integration for real-time analysis, and team collaboration. Strengthened problem-solving and teamwork while addressing healthcare accessibility challenges.",
  link: "https://www.linkedin.com/posts/jawad-ahmed-16130b220_ai-hackathon-neuraviahacks2025-activity-7367185788859604995-Jgh6?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFri_wEBc9YxwRRlN6vhMfrrO2xCK4H3zkM"
}

];

export default function Hackathons() {
  return (
    <ul className="space-y-8">
      {hackathons.map((h, i) => (
        <li key={i} className="relative">
          {/* Dot */}
          <span className="absolute -left-3 top-1.5 h-3 w-3 rounded-full 
                           bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md" />
          <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 
                          rounded-xl p-5 shadow-md hover:shadow-cyan-500/40 transition">
            <p className="text-xs text-cyan-400">{h.year}</p>
            <h3 className="text-lg font-semibold text-white">{h.title}</h3>
            <p className="text-gray-400 text-sm mt-1">{h.desc}</p>

            {/* View Button */}
            {h.link && (
              <a
                href={h.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-4 py-2 text-sm font-semibold rounded-lg 
                           bg-gradient-to-r from-cyan-500 to-blue-600 text-white 
                           shadow-md hover:shadow-cyan-500/40 hover:scale-105 transition"
              >
                View 
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
