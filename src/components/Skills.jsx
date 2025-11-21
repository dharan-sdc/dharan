import { useState } from "react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiSpringboot,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { DiIntellij } from "react-icons/di";

export default function Skills() {
  const [filter, setFilter] = useState("All");

  const skills = [
    { name: "HTML", icon: <SiHtml5 />, category: "Frontend", color: "bg-orange-100 text-orange-600" },
    { name: "CSS", icon: <SiCss3 />, category: "Frontend", color: "bg-blue-100 text-blue-600" },
    { name: "JavaScript", icon: <SiJavascript />, category: "Frontend", color: "bg-yellow-100 text-yellow-500" },
    { name: "React", icon: <SiReact />, category: "Frontend", color: "bg-blue-100 text-blue-500" },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, category: "Frontend", color: "bg-cyan-100 text-cyan-500" },

    { name: "Node.js", icon: <SiNodedotjs />, category: "Backend", color: "bg-green-100 text-green-600" },
    { name: "Express.js", icon: <SiExpress />, category: "Backend", color: "bg-gray-100 text-gray-800" },
    { name: "Java", icon: <FaJava />, category: "Backend", color: "bg-red-100 text-red-600" },
    { name: "Spring Boot", icon: <SiSpringboot />, category: "Backend", color: "bg-green-100 text-green-700" },
    { name: "Python", icon: <SiPython />, category: "Backend", color: "bg-blue-100 text-blue-700" },

    { name: "MySQL", icon: <SiMysql />, category: "Database", color: "bg-blue-100 text-blue-700" },
    { name: "PostgreSQL", icon: <SiPostgresql />, category: "Database", color: "bg-blue-200 text-blue-800" },
    { name: "MongoDB", icon: <SiMongodb />, category: "Database", color: "bg-green-100 text-green-600" },

    { name: "Git", icon: <SiGit />, category: "Tools", color: "bg-orange-100 text-orange-700" },
    { name: "GitHub", icon: <SiGithub />, category: "Tools", color: "bg-gray-100 text-gray-900" },
    { name: "Postman", icon: <SiPostman />, category: "Tools", color: "bg-orange-100 text-orange-600" },
    { name: "Docker", icon: <SiDocker />, category: "Tools", color: "bg-blue-100 text-blue-500" },
    { name: "IntelliJ IDEA", icon: <DiIntellij />, category: "Tools", color: "bg-purple-100 text-purple-700" },
  ];

  const categories = ["All", "Frontend", "Backend", "Database", "Tools"];

  const filteredSkills =
    filter === "All" ? skills : skills.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-8">
          My <span className="text-blue-600">Skills</span>
        </h2>

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full font-medium transition ${filter === cat
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-gray-700 border hover:bg-blue-100"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow hover:shadow-lg hover:scale-105 transition transform"
            >
              <div
                className={`w-20 h-20 flex items-center justify-center mb-4 rounded-full text-4xl ${skill.color}`}
              >
                {skill.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-700">{skill.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{skill.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
