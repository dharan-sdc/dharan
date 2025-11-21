import { FaExternalLinkAlt } from "react-icons/fa";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";

export default function Experience() {
  const experiences = [
    {
      role: "Tech Support Intern",
      company: "Icanio Technologies Inc.",
      duration: "Aug 2025 – Present",
      description:
        "Developed backend features, supported CI/CD, monitored systems, analyzed logs, and ensured smooth deployments with the team.",
      tech: ["Monitoring Tools", "Jira", "Confluence", "CI/CD Basics", "Grafana"],
    },
    {
      role: "DSA Problem Solver",
      company: "LeetCode & GeeksforGeeks",
      duration: "Jan 2024 – Present",
      description:
        "Solved 450+ Data Structures & Algorithms problems across LeetCode and GFG, focusing on patterns, optimization, and clean problem-solving approaches.",
      tech: [
        "Arrays",
        "Strings",
        "Two Pointers",
        "Sliding Window",
        "Binary Search",
        "Recursion",
        "Trees & Graphs",
        "Dynamic Programming",
        "Hashing",
        "Heap & Priority Queue",
      ],
      links: {
        leetcode: "https://leetcode.com/u/dharanSdc/",
        gfg: "https://www.geeksforgeeks.org/user/dharan01010100/",
      },
    },
  ];

  return (
    <section id="experience" className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          My <span className="text-blue-600">Experience</span>
        </h2>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 top-0 w-1 bg-blue-300 h-full -translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative w-full flex flex-col md:flex-row items-center ${isLeft ? "md:justify-start" : "md:justify-end"
                    }`}
                >
                  {/* Timeline Indicator */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-blue-600 rounded-full z-10"></div>

                  {/* Experience Card */}
                  <div
                    className={`bg-white p-6 rounded-2xl shadow hover:shadow-lg transition max-w-md w-full md:w-1/2 ${isLeft ? "md:mr-auto" : "md:ml-auto"
                      }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-2xl font-semibold text-gray-800">
                        {exp.role}
                      </h3>
                      <span className="text-gray-500">{exp.duration}</span>
                    </div>

                    <h4 className="text-lg font-medium text-blue-600 mb-2">
                      {exp.company}
                    </h4>

                    <p className="text-gray-700 mb-4">{exp.description}</p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {exp.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Conditional Links Section */}
                    {exp.links && (
                      <div className="flex gap-4 items-center mt-3">
                        <a
                          href={exp.links.leetcode}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
                        >
                          <SiLeetcode className="text-xl" />
                          <span className="font-medium">LeetCode</span>
                          <FaExternalLinkAlt className="text-sm" />
                        </a>

                        <a
                          href={exp.links.gfg}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition"
                        >
                          <SiGeeksforgeeks className="text-xl" />
                          <span className="font-medium">GFG</span>
                          <FaExternalLinkAlt className="text-sm" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
