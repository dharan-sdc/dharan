'use client';

import { useState } from 'react';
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
  SiPostman,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';

export default function Skills() {
  const [filter, setFilter] = useState('All');

  const skills = [
    { name: 'JavaScript', icon: <SiJavascript />, category: 'Frontend', color: 'bg-yellow-100 text-yellow-600' },
    { name: 'React', icon: <SiReact />, category: 'Frontend', color: 'bg-blue-100 text-blue-600' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss />, category: 'Frontend', color: 'bg-cyan-100 text-cyan-600' },
    { name: 'Node.js', icon: <SiNodedotjs />, category: 'Backend', color: 'bg-green-100 text-green-600' },
    { name: 'Express.js', icon: <SiExpress />, category: 'Backend', color: 'bg-gray-100 text-gray-700' },
    { name: 'Java', icon: <FaJava />, category: 'Backend', color: 'bg-red-100 text-red-600' },
    { name: 'Spring Boot', icon: <SiSpringboot />, category: 'Backend', color: 'bg-green-100 text-green-700' },
    { name: 'Python', icon: <SiPython />, category: 'Backend', color: 'bg-blue-100 text-blue-700' },
    { name: 'MySQL', icon: <SiMysql />, category: 'Database', color: 'bg-blue-100 text-blue-800' },
    { name: 'PostgreSQL', icon: <SiPostgresql />, category: 'Database', color: 'bg-blue-200 text-blue-900' },
    { name: 'MongoDB', icon: <SiMongodb />, category: 'Database', color: 'bg-green-100 text-green-700' },
    { name: 'Git', icon: <SiGit />, category: 'Tools', color: 'bg-orange-100 text-orange-700' },
    { name: 'GitHub', icon: <SiGithub />, category: 'Tools', color: 'bg-gray-100 text-gray-900' },
    { name: 'Docker', icon: <SiDocker />, category: 'Tools', color: 'bg-blue-100 text-blue-600' },
    { name: 'Postman', icon: <SiPostman />, category: 'Tools', color: 'bg-orange-100 text-orange-700' },
  ];

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];
  const filteredSkills = filter === 'All' ? skills : skills.filter((s) => s.category === filter);

  return (
    <section id="skills" className="bg-background py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-foreground mb-8">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                filter === cat
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-card text-foreground border border-border hover:bg-muted'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow hover:shadow-lg hover:scale-105 transition border border-border"
            >
              <div className={`w-16 h-16 flex items-center justify-center mb-4 rounded-full text-3xl ${skill.color}`}>
                {skill.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground">{skill.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{skill.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
