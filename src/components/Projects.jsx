import { useState, useEffect } from "react";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects = [
    {
      id: 1,
      title: "DOMBOX – Chat-Style Note App",
      tagline: "A WhatsApp-like personal note-taking app with secure local storage and chat-style UI.",
      overview:
        "DOMBOX is a messaging-style note-taking mobile application built using Flutter. It allows users to create, lock, categorize, and organize notes in a chat-like interface for faster readability. All data is stored securely using Hive local database with complete offline functionality.",
      problem:
        "Most note apps feel like documents. Users want something faster, lightweight, and familiar — like a chat screen — where they can store thoughts instantly instead of organizing long pages.",
      solution:
        "DOMBOX solves this by turning notes into chat messages. Each note behaves like a message balloon with categories, lock protection, starred highlights, and instant search.",
      features: [
        "WhatsApp-style chat interface for all notes",
        "Local secure storage using Hive (100% offline access)",
        "Locked notes with PIN/Password",
        "Categories & colored labels",
        "Starred notes and quick filter",
        "Media/file picker for attachments",
        "Chat backup & local export",
        "Smooth animations and responsive UI",
      ],
      images: [
        "/projects/dombox/1.jpg",
        "/projects/dombox/image-1.jpg",
        "/projects/dombox/image-2.jpg",
      ],
      techStack: [
        "Flutter",
        "Hive Local Database",
        "State Management",
        "Dart",
        "File Picker",
        "Local Backup / Restore"
      ],
      github: "https://github.com/dharan-sdc/DOMBOX",
      demo: "#",
      brochure: "",
      highlights: [
        "Designed for speed: Add notes in < 1 second",
        "No server required — perfect for privacy-heavy users",
        "Optimized Hive adapters for fast reads/writes",
        "Responsive for mobile + tablet layouts",
        "Lightweight bundle size (< 14MB)"
      ]
    },
    {
      id: 2,
      title: "A0-MART – Supermarket Billing System",
      tagline: "End-to-end supermarket billing and management system with cashier and manager roles.",
      overview:
        "A0-MART is a full-featured supermarket billing and management platform. It allows cashiers to manage sales, while managers can track inventory, apply loyalty points, manage coupons, and monitor expired products.",
      problem:
        "Traditional billing systems are slow and error-prone, lacking automation for loyalty programs, coupon handling, and expiry tracking.",
      solution:
        "A0-MART automates billing, loyalty points, coupon management, and inventory tracking with role-based access to simplify day-to-day operations.",
      features: [
        "Cashier onboarding and billing",
        "Manager approval dashboard",
        "Loyalty points and discounts system",
        "Coupon management & expiry tracking",
        "Role-based authentication and access control",
        "Inventory management"
      ],
      images: [
        "/projects/ao-mart/0.jpg",
        "/projects/ao-mart/1.jpeg",
        "/projects/ao-mart/2.jpeg",
        "/projects/ao-mart/3.jpeg"
      ],
      techStack: ["MongoDB Atlas", "Express", "React", "Node.js", "JWT"],
      github: "https://github.com/dharan-sdc/A0-MART",
      demo: "#",
      brochure: "",
      highlights: [
        "Full-stack web application with MERN stack",
        "Role-based access for managers and cashiers",
        "Integrated discount & loyalty system",
        "Improved speed and accuracy for billing operations"
      ]
    },
    {
      id: 3,
      title: "TradeO – Crypto Trading Platform",
      tagline: "Real-time crypto trading platform with secure wallets and market data integration.",
      overview:
        "TradeO is a high-performance crypto trading platform built using Spring Boot, React, and MySQL. It offers real-time market data, wallet-to-wallet transactions, two-factor authentication, and optimized bank withdrawals.",
      problem:
        "Many trading platforms suffer from slow execution, high API overhead, and lack of user-friendly transaction management.",
      solution:
        "TradeO provides fast trading execution, reliable wallet management, 2FA security, and optimized APIs to reduce overhead and latency.",
      features: [
        "Real-time market data integration",
        "Wallet-to-wallet transactions",
        "Two-factor authentication (2FA) for security",
        "Optimized API calls for faster trading",
        "Bank withdrawal processing",
        "Responsive trading dashboard"
      ],
      images: [
        "/projects/tradeo/1.jpg",
        "/projects/tradeo/4.png",
        "/projects/tradeo/3.png",
        "/projects/tradeo/5.png"
      ],
      techStack: ["Spring Boot", "React", "MySQL", "State Management", "Razorpay", "CoinGecko API"],
      github: "https://github.com/dharan-sdc/TradeO",
      demo: "#",
      brochure: "",
      highlights: [
        "Reduced API overhead by 30%",
        "High-performance real-time trading",
        "Secure wallet management and 2FA",
        "Optimized UI for trading efficiency"
      ]
    },
    {
      id: 4,
      title: "Trek Tales – Travel Journey Book Documentation Platform",
      tagline: "MERN-based travel journaling platform for documenting trips with images and storytelling.",
      overview:
        "Trek Tales enables users to document travel experiences with images, dates, and rich stories. Features include structured storytelling via cards, JWT authentication, cloud storage, and engagement tracking.",
      problem:
        "Travelers often rely on scattered notes or images without proper storytelling structure or cloud backup.",
      solution:
        "Trek Tales centralizes travel documentation into structured cards with image uploads, cloud storage, and interactive journaling features.",
      features: [
        "MERN stack web application",
        "JWT authentication",
        "Image and media upload to cloud",
        "Structured card-view storytelling",
        "User engagement analytics"
      ],
      images: [
        "/projects/trek-tales/3.png",
        "/projects/trek-tales/2.png",
        "/projects/trek-tales/1.png"
      ],
      techStack: ["MongoDB Atlas", "Express", "React", "Node.js", "JWT"],
      github: "https://github.com/dharan-sdc/Travel-journey",
      demo: "#",
      brochure: "",
      highlights: [
        "Document trips in one platform",
        "Cloud-based storage for images",
        "Secure JWT-based authentication",
        "Responsive and engaging UI"
      ]
    },
    {
      id: 5,
      title: "Life Insurance Management System (Team Project)",
      tagline: "PHP-based insurance management platform with role-based operations and database integration.",
      overview:
        "This platform manages insurance policies, client data, payments, and agents. Includes a simple UI with role-based access and integration with MySQL database for structured storage.",
      problem:
        "Insurance management is error-prone and complex without a centralized platform with role management and secure data storage.",
      solution:
        "The system streamlines policy management, payments, and agent operations with secure MySQL integration and role-based UI.",
      features: [
        "Manage policies, clients, and payments",
        "Role-based operations for agents and admin",
        "Easy-to-use UI",
        "MySQL database integration",
        "Reporting and analytics"
      ],
      images: [
        "/projects/lims/1.png",
        "/projects/lims/2.png",
        "/projects/lims/3.png"
      ],
      techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/dharan-sdc/Insurance-Management-Project",
      demo: "https://github.com/dharan-sdc/Insurance-Management-Project",
      brochure: "",
      highlights: [
        "Team collaboration project",
        "Centralized insurance data management",
        "Role-based secure access",
        "Built with PHP & MySQL"
      ]
    },
    {
      id: 6,
      title: "YouTube UI Clone",
      tagline: "Responsive YouTube interface clone with thumbnails and shorts layout.",
      overview:
        "A fully responsive clone of the YouTube interface built with HTML & CSS. Includes video thumbnails, shorts layout, and breakpoint responsiveness for multiple screen widths.",
      problem:
        "Learning UI/UX is difficult without practice in cloning real platforms and handling responsive design.",
      solution:
        "This clone allows for front-end experimentation, responsiveness testing, and UI practice by mimicking YouTube layout and functionality.",
      features: [
        "Responsive YouTube layout",
        "Video thumbnails and shorts sections",
        "Breakpoints for 700px, 1100px, and 1400px",
        "HTML & CSS practice project"
      ],
      images: [
        "/projects/yt-clone/yt-clone.jpg",
        "/projects/yt-clone/yt-projects.png"
      ],
      techStack: ["HTML", "CSS"],
      github: "https://github.com/dharan-sdc/UI-youtubeClone",
      demo: "https://dharan-sdc.github.io/UI-youtubeClone/",
      brochure: "",
      highlights: [
        "Front-end practice project",
        "Responsive design experience",
        "Pixel-perfect YouTube clone"
      ]
    },
    {
      id: 7,
      title: "Rock Paper Scissors Game",
      tagline: "Classic game with dynamic DOM updates and JavaScript logic.",
      overview:
        "A fun, interactive Rock-Paper-Scissors game implemented in JavaScript. Users can select moves, see dynamic result updates, and enjoy smooth gameplay.",
      problem:
        "Beginner developers often need practice with DOM manipulation and event-driven JavaScript.",
      solution:
        "This project reinforces DOM handling, event listening, and state management in JavaScript by implementing a classic game.",
      features: [
        "Interactive Rock-Paper-Scissors gameplay",
        "DOM updates for result display",
        "Dynamic score tracking",
        "Responsive button-based UI"
      ],
      images: [
        "/projects/rps-js/rps1.png",
        "/projects/rps-js/rps2.png"
      ],
      techStack: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/dharan-sdc/Rock-Paper-Scissors",
      demo: "https://dharan-sdc.github.io/Rock-Paper-Scissors/",
      brochure: "",
      highlights: [
        "Beginner-friendly JavaScript project",
        "Practices DOM manipulation",
        "Event-driven UI logic"
      ]
    },
    {
      id: 8,
      title: "To-Do List App (JavaScript)",
      tagline: "Efficient task management using JavaScript and JSON-based local storage.",
      overview:
        "A simple To-Do list app that allows users to add, delete, and manage tasks. Uses JSON-based local storage to persist tasks across sessions.",
      problem:
        "Many task management apps are too complex for small personal tasks. Users need lightweight, offline-capable apps.",
      solution:
        "This project provides a simple, offline-capable To-Do app with CRUD operations for tasks, using plain JavaScript and JSON storage.",
      features: [
        "Add, remove, and manage tasks",
        "JSON-based local storage for persistence",
        "Lightweight and responsive UI",
        "Offline access"
      ],
      images: [
        "/projects/to-do/to-do.png",
        "/projects/to-do/2.png",
        "/projects/to-do/3.png"
      ],
      techStack: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/dharan-sdc/JS-todo",
      demo: "https://dharan-sdc.github.io/JS-todo/",
      brochure: "",
      highlights: [
        "Lightweight To-Do app",
        "Offline-capable with local storage",
        "Front-end JavaScript practice"
      ]
    }
  ];


  // Auto-slide images
  useEffect(() => {
    if (!selectedProject) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % selectedProject.images.length
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [selectedProject]);

  // Reset image index on new project selection
  const openProject = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (!selectedProject) return;
    setCurrentImageIndex(
      (prevIndex) => (prevIndex + 1) % selectedProject.images.length
    );
  };

  const prevImage = () => {
    if (!selectedProject) return;
    setCurrentImageIndex(
      (prevIndex) =>
        (prevIndex - 1 + selectedProject.images.length) %
        selectedProject.images.length
    );
  };

  return (
    <section id="projects" className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          My <span className="text-blue-600">Projects</span>
        </h2>

        {/* Project Cards */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition transform cursor-pointer"
              onClick={() => openProject(project)}
            >
              <img
                src={project.images[0]}
                alt={project.title}
                className="rounded-t-2xl w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2">
                  {project.tagline || project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 overflow-auto p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl max-w-5xl w-full p-6 relative shadow-2xl flex flex-col lg:flex-row gap-6 animate-fadeIn">

              {/* Close button */}
              <button
                className="absolute top-4 right-4 text-gray-500 text-3xl font-bold hover:text-gray-800"
                onClick={() => setSelectedProject(null)}
              >
                &times;
              </button>

              {/* Left: Image Carousel */}
              <div className="lg:w-1/2 relative group">
                <img
                  src={selectedProject.images[currentImageIndex]}
                  alt={`${selectedProject.title}-${currentImageIndex}`}
                  className="rounded-2xl w-full object-cover h-96 transition-all"
                />

                {/* Prev button */}
                <button
                  onClick={prevImage}
                  className="hidden group-hover:flex absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full"
                >
                  ❮
                </button>

                {/* Next button */}
                <button
                  onClick={nextImage}
                  className="hidden group-hover:flex absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full"
                >
                  ❯
                </button>

                {/* Dots */}
                <div className="absolute bottom-3 w-full flex justify-center gap-2">
                  {selectedProject.images.map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-full ${i === currentImageIndex ? "bg-white" : "bg-gray-400"
                        }`}
                    />
                  ))}
                </div>
              </div>

              {/* Right: Details */}
              <div className="lg:w-1/2 flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-2">
                    {selectedProject.title}
                  </h3>

                  {/* Tagline */}
                  {selectedProject.tagline && (
                    <p className="text-gray-600 italic mb-3">
                      {selectedProject.tagline}
                    </p>
                  )}

                  {/* Description */}
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {selectedProject.overview || selectedProject.description}
                  </p>

                  {/* Tech stack */}
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">
                    Tech Stack:
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {(selectedProject.techStack?.length
                      ? selectedProject.techStack
                      : selectedProject.tech
                    ).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>


                  <div className="mb-4">
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">
                      problem:
                    </h4>
                    {selectedProject.problem}
                  </div>
                  <div className="mb-4">
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">
                      solution:
                    </h4>
                    {selectedProject.solution}
                  </div>

                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 mt-4">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-900 transition"
                    >
                      GitHub
                    </a>
                  )}
                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Live Demo
                    </a>
                  )}
                  {selectedProject.brochure && (
                    <a
                      href={selectedProject.brochure}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                      Brochure
                    </a>
                  )}
                </div>
                <button
                  className="absolute bottom-4 right-4 text-gray-500 text-3xl font-bold hover:text-gray-800"
                  onClick={() => setSelectedProject(null)}
                >
                  &times;
                </button>

              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
