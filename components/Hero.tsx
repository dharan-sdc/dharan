'use client';

import { motion } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import Counter from './Counter';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 bg-background overflow-hidden pt-20"
    >
      {/* Social Icons */}
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="hidden lg:flex flex-col items-center gap-6 fixed left-6 top-1/2 -translate-y-1/2 z-40"
      >
        {/* Container for better visual balance */}
        <div className="flex flex-col items-center gap-5 px-3 py-5 bg-background/40 backdrop-blur-md border border-border rounded-2xl shadow-lg">

          <a
            href="https://github.com/dharan-sdc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-foreground hover:scale-110 transition-all duration-200"
          >
            <FaGithub size={28} />
          </a>

          <a
            href="https://www.linkedin.com/in/thulasidharan-p/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground hover:scale-110 transition-all duration-200"
          >
            <FaLinkedin size={28} />
          </a>

          <a
            href="https://www.instagram.com/dharan_sdc.01010100/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-muted-foreground hover:text-foreground hover:scale-110 transition-all duration-200"
          >
            <FaInstagram size={28} />
          </a>

          {/* Divider */}
          <div className="w-px h-20 bg-border opacity-60"></div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              DHARAN
            </h1>
            <p className="mt-3 text-lg sm:text-xl text-muted-foreground font-medium">
              Full Stack Developer • Backend Specialist
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg"
          >
            I build scalable backend systems and modern web applications using{' '}
            <span className="font-semibold text-foreground">
              Java, Spring Boot, React, and REST APIs
            </span>
            . I focus on clean architecture, performance optimization, and
            production-ready solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="px-6 sm:px-8 py-3 bg-foreground text-background rounded-lg font-medium hover:shadow-lg transition"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 sm:px-8 py-3 border border-border rounded-lg hover:bg-secondary transition font-medium"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 max-w-sm">
            <div className="p-3 sm:p-4 bg-card rounded-lg text-center border border-border">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                <Counter from={0} to={4} />+
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Projects
              </p>
            </div>

            <div className="p-3 sm:p-4 bg-card rounded-lg text-center border border-border">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                <Counter from={0} to={6} />+
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Certs
              </p>
            </div>

            <div className="p-3 sm:p-4 bg-card rounded-lg text-center border border-border">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                <Counter from={0} to={5} />+
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Stacks
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="hidden md:flex justify-center"
        >
          <div className="relative">
            <img
              src="/profile.png"
              alt="Dharan"
              className="relative w-[300px] md:w-[420px] lg:w-[480px] rounded-2xl shadow-2xl border-4 border-white object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{ delay: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <a href="#about" className="text-2xl">
          <FiArrowDown />
        </a>
      </motion.div>
    </section>
  );
}