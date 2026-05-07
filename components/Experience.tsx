'use client';

import { FaExternalLinkAlt } from 'react-icons/fa';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';

export default function Experience() {
  const experiences = [
    {
      role: 'Support Engineer 1',
      company: 'Icanio Technologies Inc.',
      duration: 'Apr 2026 – Present',
      description:
        'Handled production support for backend services, resolved critical issues, monitored system performance, and ensured stable deployments. Collaborated with development & DevOps teams to debug, optimize, and improve system reliability.',
      tech: ['Grafana', 'Jira', 'Confluence', 'CI/CD Pipelines', 'Log Analysis'],
    },
    {
      role: 'Tech Support Intern',
      company: 'Icanio Technologies Inc.',
      duration: 'Aug 2025 – Mar 2026',
      description:
        'Assisted in monitoring applications, analyzing logs, and supporting CI/CD processes. Worked with senior engineers to understand production systems and contributed to basic issue resolution and documentation.',
      tech: ['Jira', 'Confluence', 'CI/CD Basics', 'Monitoring Tools'],
    },
    {
      role: 'DSA Problem Solver',
      company: 'LeetCode & GeeksforGeeks',
      duration: 'Jan 2024 – Present',
      description:
        'Solved 450+ Data Structures & Algorithms problems across LeetCode and GFG, focusing on patterns, optimization, and clean problem-solving approaches.',
      tech: ['Arrays', 'Strings', 'Trees & Graphs', 'DP', 'Hashing'],
      links: {
        leetcode: 'https://leetcode.com/u/dharanSdc/',
        gfg: 'https://www.geeksforgeeks.org/user/dharan01010100/',
      },
    },
  ];

  return (
    <section id="experience" className="bg-background py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-foreground mb-12">
          My <span className="text-primary">Experience</span>
        </h2>

        <div className="relative">
          <div className="absolute left-1/2 top-0 w-1 bg-primary/30 h-full -translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative w-full flex flex-col md:flex-row items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 bg-primary rounded-full z-10 border-4 border-muted"></div>

                  <div
                    className={`bg-card p-6 rounded-lg shadow hover:shadow-lg transition max-w-md w-full md:w-1/2 border border-border ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold text-foreground">
                        {exp.role}
                      </h3>
                      <span className="text-xs text-muted-foreground">{exp.duration}</span>
                    </div>

                    <h4 className="text-base font-medium text-primary mb-2">
                      {exp.company}
                    </h4>

                    <p className="text-muted-foreground text-sm mb-3">{exp.description}</p>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {exp.tech.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {exp.links && (
                      <div className="flex gap-4 items-center mt-3">
                        <a
                          href={exp.links.leetcode}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition text-sm"
                        >
                          <SiLeetcode className="text-lg" />
                          <span>LeetCode</span>
                          <FaExternalLinkAlt className="text-xs" />
                        </a>
                        <a
                          href={exp.links.gfg}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition text-sm"
                        >
                          <SiGeeksforgeeks className="text-lg" />
                          <span>GFG</span>
                          <FaExternalLinkAlt className="text-xs" />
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
