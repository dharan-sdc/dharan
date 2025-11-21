import { useState, useEffect } from "react";

export default function BlogSection() {
  const [currentBlogIndex, setCurrentBlogIndex] = useState(0);
  const [selectedBlog, setSelectedBlog] = useState(null);

  const blogs = [
    {
      id: 4,
      title: "AI Chatbot Research Paper – ICDICI-096",
      images: ["/blogs/researchpaper.jpg"],
      date: "2025",
      summary:
        "Co-authored a research paper comparing Gemini AI, DeepSeek AI, and Qwen AI using OpenRouter API.",
      description:
        "Published a comparative research study titled “Comparative Examination of AI Chatbots for Assessing Gemini AI, DeepSeek AI, and Qwen AI via OpenRouter API Integration.” The paper evaluates model performance across multiple tasks and metrics, focusing on accuracy, reasoning capability, latency, stability, and real-world applicability.",
      link: "https://ieeexplore.ieee.org/document/11134904",
    },

    {
      id: 2,
      title: "Sentinel AI – KEC Ideathon 2025 (3rd Prize)",
      images: ["/blogs/kec-ideathon.jpg"],
      date: "2025",
      summary:
        "Developed Sentinel AI, a real-time emergency detection system using computer vision and AI.",
      description:
        "Built a real-time multi-incident detection system that identifies fire, violence, accidents, and fall events from live camera streams. Achieved 3rd prize at the KEC Ideathon 2025 for innovation in safety and surveillance using AI/ML and deep learning.",
      link: "https://www.linkedin.com/posts/thulasidharan-p_sentinelai-kecideathon2025-aiforsafety-activity-7357321592948871169-qO7p?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEWB2bUB3ihIosBiFrFV6Bgq7Ecf-IwY_Ys",
    },

    {
      id: 3,
      title: "Chatbot for Ticket Booking – Paper Presentation",
      images: ["/blogs/gce-tbs.jpg"],
      date: "2024",
      summary:
        "Presented a smart ticket-booking chatbot capable of handling real-time queries and booking flow.",
      description:
        "Presented the research and implementation of a ticket booking chatbot at Government College of Engineering, Erode. The chatbot supports conversational booking, fare checking, seat availability, and payment integration using AI-powered workflows.",
      link: "https://www.linkedin.com/posts/thulasidharan-p_ai-chatbots-ticketbooking-activity-7261760188305551360-HMob/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEWB2bUB3ihIosBiFrFV6Bgq7Ecf-IwY_Ys",
    },

    {
      id: 1,
      title: "Mini-Project Leadership Experience",
      images: ["/blogs/triangle-logo.jpg"],
      date: "2024",
      summary:
        "Led a mini-project team, managing development, coordination, planning, and delivery.",
      description:
        "Successfully led a team for a mini-project, ensuring smooth planning, task delegation, technical support, and timely submission. Focused on improving collaboration, version control, and efficient development practices within the team.",
      link: "",
    },
  ];


  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBlogIndex((prevIndex) => (prevIndex + 1) % blogs.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentBlog = blogs[currentBlogIndex];

  return (
    <section id="blog" className="bg-white py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          My <span className="text-blue-600">Activities / Blog</span>
        </h2>

        {/* Single blog card */}
        <div className="bg-gray-50 rounded-2xl shadow-lg p-6 flex flex-col items-center text-center ">
          <img
            src={currentBlog.images[0]}
            alt={currentBlog.title}
            className="rounded-2xl w-full h-64 object-cover mb-4"
          />
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">{currentBlog.title}</h3>
          <p className="text-gray-500 text-sm mb-2">{currentBlog.date}</p>
          <p className="text-gray-700 text-sm mb-4">{currentBlog.summary}</p>
          <button
            onClick={() => setSelectedBlog(currentBlog)}
            className="text-blue-600 font-medium hover:underline"
          >
            Read More
          </button>
        </div>

        {/* Modal for detailed blog */}
        {selectedBlog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-auto">
            <div className="bg-white rounded-2xl max-w-4xl w-full p-6 relative shadow-lg flex flex-col lg:flex-row gap-6">
              <button
                className="absolute top-4 right-4 text-gray-500 text-3xl font-bold hover:text-gray-800"
                onClick={() => setSelectedBlog(null)}
              >
                &times;
              </button>

              {/* Left: Images */}
              <div className="lg:w-1/2 flex flex-col gap-4">
                {selectedBlog.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${selectedBlog.title}-${i}`}
                    className="rounded-2xl w-full object-cover h-56"
                  />
                ))}
              </div>

              {/* Right: Details */}
              <div className="lg:w-1/2 flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-4">{selectedBlog.title}</h3>
                  <p className="text-gray-500 mb-2">{selectedBlog.date}</p>
                  <p className="text-gray-700 mb-6">{selectedBlog.description}</p>
                </div>

                {selectedBlog.link && (
                  <div className="flex gap-4">
                    <a
                      href={selectedBlog.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      External Link
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
