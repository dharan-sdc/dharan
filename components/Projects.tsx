'use client';

import { useState, useEffect } from 'react';

type Project = {
  id: number;
  title: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  tech: string[];
  images: string[];
  github: string;
};

// ✅ Move outside component (performance)
const projects: Project[] = [
  {
    id: 1,
    title: 'TradeO – Crypto Trading Platform',
    tagline:
      'Real-time crypto trading platform with secure wallets and market data integration.',
    overview:
      'TradeO is a high-performance crypto trading platform built using Spring Boot, React, and MySQL. It offers real-time market data and wallet management.',
    problem:
      "Many trading platforms suffer from slow execution, high API overhead, and lack of user-friendly transaction management.",
    solution:
      "TradeO provides fast trading execution, reliable wallet management, 2FA security, and optimized APIs to reduce overhead and latency.",
    tech: ['Spring Boot', 'React', 'MySQL', 'CoinGecko API'],
    images: [
      "/projects/tradeo/12.png",
      "/projects/tradeo/1.jpg",
      "/projects/tradeo/4.png",
      "/projects/tradeo/3.png",
      "/projects/tradeo/5.png"
    ],
    github: 'https://github.com/dharan-sdc/TradeO',
  },
  {
    id: 2,
    title: 'Trek Tales – Travel Journey Book',
    tagline:
      'MERN-based travel journaling platform for documenting trips with images and storytelling.',
    overview:
      'Trek Tales enables users to document travel experiences with images, dates, and rich stories. Features include structured storytelling via cards.',
    problem:
      "Travelers often rely on scattered notes or images without proper storytelling structure or cloud backup.",
    solution:
      "Trek Tales centralizes travel documentation into structured cards with image uploads, cloud storage, and interactive journaling features.",
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    images: [
      "/projects/trek-tales/trek-tales.png",
      "/projects/trek-tales/3.png",
      "/projects/trek-tales/2.png",
      "/projects/trek-tales/1.png"
    ],
    github: 'https://github.com/dharan-sdc/Travel-journey',
  },
  {
    id: 4,
    title: 'DOMBOX – Chat-Style Note App',
    tagline:
      'A WhatsApp-like personal note-taking app with secure local storage and chat-style UI.',
    overview:
      'DOMBOX is a messaging-style note-taking mobile application built using Flutter. It allows users to create, lock, categorize, and organize notes in a chat-like interface.',
    problem:
      "Most note apps feel like documents. Users want something faster, lightweight, and familiar — like a chat screen — where they can store thoughts instantly instead of organizing long pages.",
    solution:
      "DOMBOX solves this by turning notes into chat messages. Each note behaves like a message balloon with categories, lock protection, starred highlights, and instant search.",
    tech: ['Flutter', 'Hive Local Database', 'Dart', 'File Picker'],
    images: [
      "/projects/dombox/34.png",
      "/projects/dombox/image-1.jpg",
      "/projects/dombox/image-2.jpg",
    ],
    github: 'https://github.com/dharan-sdc/DOMBOX',
  },
  {
    id: 3,
    title: 'A0-MART – Supermarket Billing System',
    tagline:
      'End-to-end supermarket billing and management system with cashier and manager roles.',
    overview:
      'A0-MART is a full-featured supermarket billing and management platform. It allows cashiers to manage sales, while managers can track inventory.',
    problem:
      "Traditional billing systems are slow and error-prone, lacking automation for loyalty programs, coupon handling, and expiry tracking.",
    solution:
      "A0-MART automates billing, loyalty points, coupon management, and inventory tracking with role-based access to simplify day-to-day operations.",
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    images: [
      "/projects/ao-mart/a0.png",
      "/projects/ao-mart/0.jpg",
      "/projects/ao-mart/1.jpeg",
      "/projects/ao-mart/2.jpeg",
      "/projects/ao-mart/3.jpeg"
    ],
    github: 'https://github.com/dharan-sdc/A0-MART',
  },
  
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // ✅ Auto image slider (only if multiple images)
  useEffect(() => {
    if (!selectedProject || selectedProject.images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prev) => (prev + 1) % selectedProject.images.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedProject]);

  // ✅ ESC key close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  return (
    <section id="projects" className="bg-background py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">
            Selected Works
          </h2>
          <p className="text-lg text-muted-foreground">
            A collection of projects built with modern technologies and best practices
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => openProject(project)}
              className="bg-card rounded-lg border border-border overflow-hidden cursor-pointer hover:border-foreground transition group"
            >
              <div className="relative overflow-hidden h-48 sm:h-56 bg-muted">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {project.tagline}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-2 sm:p-4"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="
      bg-card border border-border shadow-2xl
      w-full max-w-2xl
      rounded-2xl overflow-hidden
      flex flex-col
      max-h-[95vh]
      relative
    "
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="
        absolute top-3 right-3
        w-9 h-9 rounded-full
        bg-background/80 backdrop-blur
        flex items-center justify-center
        text-xl text-muted-foreground
        hover:text-foreground transition
        z-20
      "
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>

              {/* Image */}
              <div className="relative w-full">
                <img
                  src={selectedProject.images[currentImageIndex]}
                  alt={selectedProject.title}
                  className="
          w-full object-cover
          h-52 sm:h-64 md:h-72
        "
                />
              </div>

              {/* Scrollable Content */}
              <div
                className="
        flex-1 overflow-y-auto
        p-4 sm:p-6
      "
              >
                {/* Title */}
                <h3
                  className="
          text-xl sm:text-2xl md:text-3xl
          font-bold text-foreground mb-2
          leading-tight
        "
                >
                  {selectedProject.title}
                </h3>

                {/* Tagline */}
                <p
                  className="
          text-sm sm:text-base
          text-muted-foreground italic mb-4
        "
                >
                  {selectedProject.tagline}
                </p>

                {/* Overview */}
                <p
                  className="
          text-sm sm:text-base
          text-muted-foreground leading-relaxed mb-5
        "
                >
                  {selectedProject.overview}
                </p>

                {/* Tech Stack */}
                <h4 className="font-semibold text-foreground mb-3 text-sm sm:text-base">
                  Tech Stack:
                </h4>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="
              px-3 py-1
              bg-primary/10 text-primary
              text-xs sm:text-sm
              rounded-full
              whitespace-nowrap
            "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Problem */}
                <h4 className="font-semibold text-foreground mb-2 text-sm sm:text-base">
                  Problem:
                </h4>

                <p
                  className="
          text-sm sm:text-base
          text-muted-foreground leading-relaxed mb-5
        "
                >
                  {selectedProject.problem}
                </p>

                {/* Solution */}
                <h4 className="font-semibold text-foreground mb-2 text-sm sm:text-base">
                  Solution:
                </h4>

                <p
                  className="
          text-sm sm:text-base
          text-muted-foreground leading-relaxed mb-6
        "
                >
                  {selectedProject.solution}
                </p>

                {/* Button */}
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
          w-full sm:w-auto
          inline-flex items-center justify-center
          px-6 py-3
          bg-primary text-primary-foreground
          rounded-xl
          hover:shadow-lg
          transition-all duration-300
          font-medium
          text-sm sm:text-base
        "
                >
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}