import { FaArrowRight } from "react-icons/fa";

const ResearchPaperCard = ({ title, authors, abstract, year, doi, readTime, isTemplate }) => {
  return (
    <div className="relative bg-[#111827] rounded-2xl p-6 w-[350px] text-gray-100 shadow-lg overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-blue-500/20 rounded-full -translate-y-8 translate-x-8"></div>
      <div className="absolute bottom-0 left-0 w-20 h-20 bg-blue-400/10 rounded-full translate-y-6 -translate-x-6"></div>

      {/* "Coming Soon" Badge */}
      {isTemplate && (
        <span className="absolute top-4 right-4 bg-yellow-500 text-black text-xs font-semibold px-3 py-1 rounded-full shadow">
          Coming Soon
        </span>
      )}

      {/* Header */}
      <span className="text-xs uppercase tracking-wide text-blue-400">
        {year}
      </span>

      {/* Title */}
      <h2 className="text-xl font-bold text-white mt-2 mb-3">{title}</h2>

      {/* Authors */}
      <p className="text-sm text-gray-400 mb-4">{authors}</p>

      {/* Abstract */}
      <p className="text-sm text-gray-300 leading-relaxed line-clamp-4 mb-6">
        {abstract}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between text-sm text-gray-400">
        <span>{readTime} min read</span>
        {isTemplate ? (
          <span className="text-gray-500 italic">Not published yet</span>
        ) : (
          <a
            href={doi}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition"
          >
            Read Paper <FaArrowRight />
          </a>
        )}
      </div>
    </div>
  );
};

export default function ResearchPapers() {
  const papers = [
    {
      title: "Paper Title Placeholder",
      authors: "Author Name, Co-Author Name",
      abstract:
        "This is a placeholder abstract for a future research paper. The actual content will be available once the paper is published.",
      year: "2025",
      doi: "#",
      readTime: 10,
      isTemplate: true,
    },
    {
      title: "Research Work Coming Soon",
      authors: "Author Placeholder, Contributor Placeholder",
      abstract:
        "This card is a template for an upcoming research paper. Details will be updated once the paper is live.",
      year: "2025",
      doi: "#",
      readTime: 8,
      isTemplate: true,
    },
    {
      title: "Upcoming Aerospace Study",
      authors: "First Author, Second Author",
      abstract:
        "This is a sample abstract text serving as a placeholder. The official abstract will appear after publication.",
      year: "2025",
      doi: "#",
      readTime: 12,
      isTemplate: true,
    },
  ];

  return (
    <section className="min-h-screen bg-black px-6 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
        Research Papers
      </h1>

      {/* Global notice */}
      <p className="text-center text-gray-400 mb-16 text-lg">
         My research papers will be published soon.  
        These are only placeholder templates for now.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center">
        {papers.map((paper, i) => (
          <ResearchPaperCard key={i} {...paper} />
        ))}
      </div>
    </section>
  );
}
