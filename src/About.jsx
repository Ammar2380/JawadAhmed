import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiKaggle } from "react-icons/si";
import { MdEmail } from "react-icons/md";

export default function About() {
  return (
    <section
      id="about"
      className="w-full flex justify-center items-center px-5 md:px-10 py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl w-full rounded-2xl shadow-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-8 md:p-12"
      >
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 border-b border-gray-300 dark:border-gray-700 pb-3 mb-6">
          About Me
        </h2>

        {/* Content */}
        <div className="text-gray-700 dark:text-gray-300 space-y-4 leading-relaxed">
          <p>
            Jawad Ahmed is a Computer Systems Engineering graduate from Mehran
            University of Engineering & Technology (MUET) driven by a relentless
            passion for innovation at the intersection of Artificial
            Intelligence, Cybersecurity, and Large Language Models (LLMs). His
            work is defined by the belief that cutting-edge technology should be
            practical, accessible, and impactful.
          </p>
          <p>
            In AI, Jawad has developed projects ranging from low-resource neural
            translators to AI-powered scientific paper summarizers and
            intelligent chatbot agents—each blending strong machine learning
            foundations with creative problem-solving. His cybersecurity
            research focuses on leveraging advanced ML techniques to detect and
            mitigate network intrusions, model evolving threat landscapes, and
            evaluate system robustness against adversarial tactics.
          </p>
          <p>
            With hands-on experience in LLM fine-tuning, RAG-based systems, and
            workflow automation, Jawad bridges the gap between theory and
            deployment. His internships in AI/ML, data analytics, and research
            innovation have shaped him into a versatile engineer capable of
            working across the full data pipeline—from dataset design and
            preprocessing, to model training, evaluation, and integration into
            production systems.
          </p>
          <p>
            Beyond technical skills, he brings a research-oriented mindset—backed
            by conference-focused work and experiments with AI for cybersecurity
            applications—and an eagerness to collaborate on projects that solve
            real problems at scale. Jawad envisions a future where AI systems are
            not only powerful but also trustworthy, secure, and inclusive.
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 dark:border-gray-700 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Email */}
          <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm">
            <MdEmail className="text-lg" />
            <a
              href="Jawadcomputer13@gmail.com"
              className="hover:underline"
            >
              Jawadcomputer13@gmail.com
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 text-xl text-gray-600 dark:text-gray-400">
            <a
              href="https://github.com/hassanjawad1"
              target="_blank"
              className="hover:text-black dark:hover:text-white transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/jawad-ahmed-16130b220/"
              target="_blank"
              className="hover:text-blue-600 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              className="hover:text-sky-500 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="https://kaggle.com/"
              target="_blank"
              className="hover:text-blue-400 transition"
            >
              <SiKaggle />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
