'use client';

import { useState, useEffect } from 'react';

export default function BlogSection() {
  const [currentBlogIndex, setCurrentBlogIndex] = useState(0);
  const [selectedBlog, setSelectedBlog] = useState<any>(null);

  const blogs = [
    {
      id: 1,
      title: 'Quantum-Based AI Chatbots Research Paper [SCOPUS INDEXING]',
      date: '2026',
      summary:
        'Co-authored a research paper on quantum-classical hybrid chatbots improving response speed and efficiency.',
      description:
        'Published a comparative research study titled "Quantum-Based AI Chatbots: A Paradigm Shift from Classical Neural Models". A hybrid quantum–classical chatbot improves response speed and efficiency compared to traditional AI models.',
      images: ["/blogs/quantum.png"],
      link: 'https://ieeexplore.ieee.org/document/11134904',
    },
    {
      id: 2,
      title: 'Sentinel AI – KEC Ideathon 2025 (3rd Prize)',
      date: '2025',
      summary:
        'Developed real-time emergency detection system using computer vision and AI.',
      description:
        'Built a real-time multi-incident detection system that identifies fire, violence, accidents, and fall events from live camera streams. Achieved 3rd prize at the KEC Ideathon 2025.',
      images: ["/blogs/kec-ideathon.jpg"],
      link: 'https://www.linkedin.com/posts/thulasidharan-p_sentinelai-kecideathon2025-aiforsafety-activity-7357321592948871169-qO7p',
    },
    {
      id: 3,
      title: 'AI Chatbot Comparison Research Paper – ICDICI-096',
      date: '2025',
      summary:
        'Comparative study evaluating Gemini AI, DeepSeek AI, and Qwen AI.',
      description:
        'Published a comparative research study evaluating model performance across multiple tasks and metrics, focusing on accuracy, reasoning capability, and latency.',
      images: ["/blogs/researchpaper.jpg"],
      link: 'https://ieeexplore.ieee.org/document/11134904',
    },
    {
      id: 4,
      title: 'Chatbot for Ticket Booking – Paper Presentation',
      date: '2024',
      summary:
        'Presented smart ticket-booking chatbot capable of handling real-time queries.',
      description:
        'Presented research and implementation of a ticket booking chatbot at Government College of Engineering. The chatbot supports conversational booking and payment integration.',
      images: ["/blogs/gce-tbs.jpg"],
      link: 'https://www.linkedin.com/posts/thulasidharan-p_ai-chatbots-ticketbooking-activity-7261760188305551360-HMob',
    },
  ];

  const currentBlog = blogs[currentBlogIndex];

  useEffect(() => {
    if (selectedBlog) return;
    const interval = setInterval(() => {
      setCurrentBlogIndex((prev) => (prev + 1) % blogs.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [selectedBlog]);

  return (
    <section id="activity" className="bg-background py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-foreground mb-12">
          My <span className="text-primary">Activities</span>
        </h2>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Blog List */}
          <div className="lg:col-span-1 bg-card rounded-lg p-4 shadow border border-border h-fit">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Recent Activities
            </h3>

            <div className="flex flex-col gap-2 max-h-[320px] overflow-y-auto">
              {blogs.map((blog, index) => (
                <button
                  key={blog.id}
                  onClick={() => setCurrentBlogIndex(index)}
                  className={`text-left p-3 rounded transition text-sm ${
                    index === currentBlogIndex
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <p className="font-medium line-clamp-2">{blog.title}</p>
                  <span className="text-xs opacity-75">{blog.date}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Selected Blog Card */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg shadow border border-border p-6 flex flex-col">
              <img
                src={currentBlog.images[0]}
                alt={currentBlog.title}
                className="rounded-lg w-full h-64 object-cover mb-4"
              />

              <h3 className="text-2xl font-semibold text-foreground mb-2">
                {currentBlog.title}
              </h3>

              <p className="text-muted-foreground text-sm mb-3">
                {currentBlog.date}
              </p>

              <p className="text-muted-foreground mb-4 line-clamp-3">
                {currentBlog.summary}
              </p>

              <button
                onClick={() => setSelectedBlog(currentBlog)}
                className="text-primary font-medium hover:underline self-start"
              >
                Read More →
              </button>
            </div>
          </div>
        </div>

        {/* Modal */}
        {selectedBlog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-auto p-4">
            <div className="bg-card rounded-lg max-w-2xl w-full p-6 relative shadow-lg border border-border">
              <button
                className="absolute top-4 right-4 text-muted-foreground text-2xl hover:text-foreground"
                onClick={() => setSelectedBlog(null)}
              >
                ×
              </button>

              <img
                src={selectedBlog.images[0]}
                alt={selectedBlog.title}
                className="rounded-lg w-full h-64 object-cover mb-4"
              />

              <h3 className="text-2xl font-bold text-foreground mb-2">
                {selectedBlog.title}
              </h3>
              <p className="text-muted-foreground mb-4">{selectedBlog.date}</p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {selectedBlog.description}
              </p>

              {selectedBlog.link && (
                <a
                  href={selectedBlog.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg transition"
                >
                  Learn More
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
