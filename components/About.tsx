'use client';

import { FaDownload } from 'react-icons/fa';

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-background flex items-center justify-center px-4 sm:px-6 py-20 "
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground">
            Crafting scalable systems and modern web experiences
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Bio */}
          <div className="md:col-span-2 space-y-6">
            <div className="prose prose-sm max-w-none">
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                I&apos;m <span className="font-semibold text-foreground">Dharan</span>, a Full Stack Developer passionate about building scalable backend systems, microservices, and intuitive user experiences. I currently work as a Support Engineer at Icanio Technologies, helping teams solve complex technical challenges.
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                My journey in tech started with curiosity about how systems work. Today, I focus on designing clean architectures, optimizing performance, and writing code that others can understand and maintain. I believe the best software comes from understanding both the technical requirements and user needs.
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                When I&apos;m not coding, I enjoy writing about technology, contributing to open source projects, and exploring new frameworks and tools that push the boundaries of what&apos;s possible.
              </p>
            </div>

            {/* Skills Summary */}
            <div className="bg-card p-6 sm:p-8 rounded-lg border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">Core Competencies</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground">Backend</p>
                  <p className="text-muted-foreground">Java, Spring Boot, REST APIs, Microservices</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Frontend</p>
                  <p className="text-muted-foreground">React, Next.js, TypeScript, Tailwind CSS</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Databases</p>
                  <p className="text-muted-foreground">MySQL, PostgreSQL, MongoDB, Redis</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Tools</p>
                  <p className="text-muted-foreground">Git, Docker, AWS, CI/CD</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">
                Get in Touch
              </h4>
              <div className="space-y-3 text-sm">
                <p>
                  <span className="font-semibold text-foreground block text-xs">Email</span>
                  <a href="mailto:dharanpostmail@gmail.com" className="text-muted-foreground hover:text-foreground">
                    dharanpostmail@gmail.com
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-foreground block text-xs">Phone</span>
                  <a href="tel:+919514548097" className="text-muted-foreground hover:text-foreground">
                    +91 95145 48097
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-foreground block text-xs">Location</span>
                  <span className="text-muted-foreground">Tamil Nadu, India</span>
                </p>
              </div>
            </div>

            {/* Education Card */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">
                Education
              </h4>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground">MCA</p>
                  <p className="text-xs text-muted-foreground">Kongu Engineering College</p>
                  <p className="text-xs text-muted-foreground">2024 — 2026 • CGPA 8.59</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">BCA</p>
                  <p className="text-xs text-muted-foreground">Apollo Arts & Science College</p>
                  <p className="text-xs text-muted-foreground">2021 — 2024 • CGPA 7.47</p>
                </div>
              </div>
            </div>

            {/* Resume Download */}
            <a
              href="/resume.pdf"
              download
              className="block w-full py-3 px-4 bg-foreground text-background text-center font-medium rounded-lg hover:shadow-lg transition"
            >
              <FaDownload className="inline mr-2" /> Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
