// Contact.jsx
import React, { useState } from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { SiKaggle } from "react-icons/si";
import emailjs from "@emailjs/browser";


const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      setFeedback("⚠️ Please fill out all fields.");
      return;
    }

    setLoading(true);
    setFeedback("");

    emailjs
     emailjs
  .send(
    "service_gde8u4r",       // ✅ your new service ID
    "template_zjim2ed",      // ✅ your new template ID
    {
      from_name: name,
      from_email: email,
      message: message,
    },
    "ltmQY-ku1G-M_-QV2"      // ✅ your new public key
  )

      .then(() => {
        setFeedback("✅ Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      })
      .catch((err) => {
        console.error(err);
        setFeedback("❌ Failed to send. Try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="relative py-20 bg-[#000000] text-gray-100">
      <div className="max-w-5xl mx-auto px-5 sm:px-10">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-4 text-[#8b5cf6]">
          Let's Make It Happen
        </h2>
        <p className="text-center text-gray-400 mb-12">
          Got a project in mind? I’d love to hear from you. Fill out the form
          below or reach me on social media.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form Card */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#1a1a1a] rounded-2xl shadow-xl border border-gray-800 p-8 flex flex-col space-y-6"
          >
            <h3 className="text-2xl font-semibold mb-4 text-[#a78bfa]">
              Send a Message
            </h3>

            {/* Name Input */}
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder=" "
                className="peer w-full p-3 rounded-lg border border-gray-700 bg-[#1a1a1a] text-gray-100 placeholder-transparent focus:ring-2 focus:ring-[#8b5cf6] outline-none"
              />
              <label className="absolute left-3 top-3 text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base transition-all duration-200 ease-out peer-focus:top-[-0.7rem] peer-focus:text-[#8b5cf6] peer-focus:text-sm">
                Your Name
              </label>
            </div>

            {/* Email Input */}
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                className="peer w-full p-3 rounded-lg border border-gray-700 bg-[#1a1a1a] text-gray-100 placeholder-transparent focus:ring-2 focus:ring-[#8b5cf6] outline-none"
              />
              <label className="absolute left-3 top-3 text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base transition-all duration-200 ease-out peer-focus:top-[-0.7rem] peer-focus:text-[#8b5cf6] peer-focus:text-sm">
                Your Email
              </label>
            </div>

            {/* Message Textarea */}
            <div className="relative">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows="5"
                placeholder=" "
                className="peer w-full p-3 rounded-lg border border-gray-700 bg-[#1a1a1a] text-gray-100 placeholder-transparent focus:ring-2 focus:ring-[#8b5cf6] outline-none"
              />
              <label className="absolute left-3 top-3 text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base transition-all duration-200 ease-out peer-focus:top-[-0.7rem] peer-focus:text-[#8b5cf6] peer-focus:text-sm">
                Your Message
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-[#8b5cf6] to-[#a78bfa] text-white font-semibold py-3 rounded-lg shadow-md hover:opacity-90 transition-all duration-300 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {feedback && (
              <p className="text-center mt-2 text-sm text-gray-300">
                {feedback}
              </p>
            )}
          </form>

          {/* Social Card */}
          <div className="bg-[#1a1a1a] rounded-2xl shadow-xl border border-gray-800 p-8 flex flex-col justify-center items-center space-y-6">
            <h3 className="text-2xl font-semibold mb-4 text-[#a78bfa]">
              Or reach me here
            </h3>
            <div className="flex space-x-6 text-gray-300">
              {[
                { icon: FaEnvelope, link: "mailto:Jawadcomputer13@gmail.com" },
                {
                  icon: FaLinkedin,
                  link: "https://www.linkedin.com/in/jawad-ahmed-16130b220/",
                },
                { icon: FaGithub, link: "https://github.com/hassanjawad1" },
                { icon: SiKaggle, link: "https://www.kaggle.com/yourusername" },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Link to ${item.link}`}
                    className="text-3xl transition-transform duration-300 hover:text-[#8b5cf6] hover:scale-110"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
            <p className="text-gray-500 mt-6 text-center">
              I usually reply within 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
