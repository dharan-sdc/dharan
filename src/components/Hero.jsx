import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { FiArrowDown } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import Counter from "./Counter";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 bg-gradient-to-b from-white to-gray-100 overflow-hidden"
    >
      {/* LEFT SIDE VERTICAL SOCIAL ICONS */}
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="hidden md:flex flex-col gap-6 text-2xl text-gray-700 fixed left-10 top-1/2 -translate-y-1/2"
      >
        <a href="https://github.com/dharan-sdc" target="_blank">
          <FaGithub className="hover:text-blue-600 transition cursor-pointer" />
        </a>

        <a href="https://www.linkedin.com/in/thulasidharan-p/" target="_blank">
          <FaLinkedin className="hover:text-blue-600 transition cursor-pointer" />
        </a>

        <a href="https://www.instagram.com/dharan_sdc.01010100/" target="_blank">
          <FaInstagram className="hover:text-pink-600 transition cursor-pointer" />
        </a>

        {/* vertical line */}
        <div className="w-[2px] h-24 bg-gray-400 mx-auto"></div>
      </motion.div>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto text-center">
        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Dharan
          </span>
        </motion.h1>

        {/* SUB-TEXT */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-4 text-lg md:text-xl text-gray-700 leading-relaxed"
        >
          Passionate Full Stack Developer specialized in
          <span className="font-semibold text-gray-900">
            {" "}Java, Spring Boot, React, APIs & Scalable Web Apps.
          </span>
        </motion.p>

        {/* STATS CARDS */}


        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-10 grid grid-cols-3 gap-4 md:gap-6"
        >
          {/* Project Count */}
          <div className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-300">
            <h3 className="text-3xl md:text-4xl font-bold text-blue-600">
              <Counter from={0} to={4} duration={1200} />+
            </h3>
            <p className="text-gray-700 mt-1">Projects Completed</p>
          </div>

          {/* Certificates */}
          <div className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-300">
            <h3 className="text-3xl md:text-4xl font-bold text-blue-600">
              <Counter from={0} to={6} duration={1200} />+
            </h3>
            <p className="text-gray-700 mt-1">Certificates Earned</p>
          </div>

          {/* Tech Stacks */}
          <div className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-300">
            <h3 className="text-3xl md:text-4xl font-bold text-blue-600">
              <Counter from={0} to={5} duration={1200} />+
            </h3>
            <p className="text-gray-700 mt-1">Primary Tech Stacks</p>
          </div>
        </motion.div>
        


        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Link
            to="projects"
            smooth={true}
            duration={500}
            offset={-70}
            className="px-8 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition cursor-pointer"
          >
            View My Work
          </Link>

          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-70}
            className="px-8 py-3 border border-gray-400 text-gray-700 rounded-xl hover:bg-gray-200 transition cursor-pointer"
          >
            Contact Me
          </Link>
        </motion.div>

        {/* SCROLL DOWN ICON */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: 12 }}
          transition={{
            delay: 1,
            duration: 1.2,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="mt-12 text-gray-600 cursor-pointer"
        >
          <Link to="about" smooth duration={500} offset={-70}>
            <FiArrowDown size={36} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
