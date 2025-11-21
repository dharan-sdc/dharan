export default function WaveTimelineOverlay() {
  const projects = [
    { title: "DomBox Notes – Chat-Style Note Management App", tech: ["Flutter", "Hive DB", "File picker"] },
    { title: "A0-MART – Supermarket Billing & Management Software", tech: ["MongoDB", "Express", "React"] },
    { title: "Sentinel AI – Real-Time Emergency Detection System", tech: ["Computer Vision", "AI/ML", "Deep Learning", "Ethical AI"] },
    { title: "AI Chatbots Research Paper", tech: ["Python", "OpenAI API", "Data Analysis"] },
    { title: "Crypto Trading Platform", tech: ["React", "Spring Boot", "PostgreSQL"] },
    { title: "Travel Journal Web App", tech: ["MongoDB", "Express", "React"] },
    { title: "Ticket Booking Chatbot", tech: ["Python", "Flask", "Payment APIs"] }
  ];

  // Duplicate for seamless scrolling
  const scrollProjects = [...projects, ...projects];

  return (
    <section id="experience" className="bg-gray-50 py-20 px-6 overflow-hidden relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          My <span className="text-blue-600">Projects & Learning</span>
        </h2>

        {/* Timeline Container */}
        <div className="relative h-20">
          {/* Wave line behind text */}
          <svg
            className="absolute top-1/2 -translate-y-1/2 w-[200%] animate-scroll-wave z-0"
            viewBox="0 0 2000 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 50 C 250 0, 500 100, 750 50 S 1250 50, 1500 50 S 2000 50, 2000 50"
              stroke="#3B82F6"
              strokeWidth="4"
              fill="transparent"
            />
          </svg>

          {/* Projects overlay */}
          <div className="absolute top-0 left-0 flex w-[200%] gap-64 animate-scroll-wave z-10">
            {scrollProjects.map((proj, index) => (
              <div key={index} className="flex flex-col items-center text-center min-w-[250px]">
                <h3 className="text-gray-800 font-semibold">{proj.title}</h3>
                <div className="flex flex-wrap justify-center gap-1 mt-1">
                  {proj.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll animation */}
      <style jsx>{`
        @keyframes scroll-wave {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-wave {
          animation: scroll-wave 15s linear infinite;
        }
      `}</style>
    </section>
  );
}
