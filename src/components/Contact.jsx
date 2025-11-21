import { useState } from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function ContactSection() {
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    fetch("https://formspree.io/f/mjklodjb", {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (response.ok) {
          setShowToast(true);
          form.reset();
          setTimeout(() => setShowToast(false), 3000);
        } else {
          alert("Oops! Something went wrong.");
        }
      })
      .catch(() => alert("Oops! Something went wrong."));
  };

  return (
    <section id="contact" className="bg-gray-900 py-20 px-6 pb-6 text-white relative">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">

        {/* Left: Contact Info */}
        <div className="space-y-8">
          <h2 className="text-4xl font-bold">
            Get in <span className="text-blue-500">Touch</span>
          </h2>
          <p className="text-gray-300">
            I’m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          {/* Contact Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <FiMapPin className="text-blue-500 text-2xl" />
              <span>New Delhi, India</span>
            </div>
            <div className="flex items-center gap-4">
              <FiMail className="text-blue-500 text-2xl" />
              <span>sdc@example.com</span>
            </div>
            <div className="flex items-center gap-4">
              <FiPhone className="text-blue-500 text-2xl" />
              <span>+91 98765 43210</span>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex gap-6 mt-6 text-2xl">
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 p-8 rounded-2xl shadow-lg flex flex-col gap-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            rows="5"
            className="px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 transition text-white font-semibold px-6 py-3 rounded-lg"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
          Message sent successfully!
        </div>
      )}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p className="text-sm md:text-base">
          &#169; {new Date().getFullYear()} <span className="text-blue-500 font-semibold">Dharan</span> - All rights reserved
        </p>
        powered by <span className="text-blue-500 font-semibold">sdcsynix 2025</span>
      </footer>

    </section>
  );
}
