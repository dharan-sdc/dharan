'use client';

import { useState } from 'react';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<any>(null);

  const certificates = [
    {
      id: 9,
      title: "NPTEL – Data Science",
      issuer: "NPTEL",
      date: "2025",
      logo: "https://gate.nptel.ac.in/images/GATE_Portal_1.png", // add logo URL if you have
      description:
        "Gained foundational knowledge in data science including statistics, data analysis, and machine learning concepts.",
      link: "https://drive.google.com/file/d/1gUR4PgjexCmSnLr5_j5YvFRGGydwdW02/view?usp=sharing",
    },
    {
      id: 10,
      title: "Claude Code in Action",
      issuer: "Anthropic",
      date: "2025",
      logo: "https://companieslogo.com/img/orig/anthropic-49a0ad78.png?t=1720244494", // add logo if available
      description:
        "Demonstrates practical usage of AI-assisted coding with Claude, including prompt engineering, code generation, and workflow integration.",
      link: "https://drive.google.com/file/d/1RCcM65Hy0km9ZLSZtsiNzkZgHxSmiHrv/view?usp=sharing",
    },
    {
      id: 11,
      title: "HackerRank Java Certificate",
      issuer: "HackerRank",
      date: "2025",
      logo: "https://bookface-images.s3.amazonaws.com/small_logos/6df4cc84a7b27db9480fd2d7bff6fa62ff56aacb.png", // add logo URL
      description:
        "Validated Java programming skills including problem-solving, OOP concepts, and coding proficiency through standardized assessments.",
      link: "https://drive.google.com/file/d/15rCdEqlZtxQkdVaP7yTIwb87bQvzHHRF/view?usp=sharing",
    },
    {
      id: 8,
      title: "MongoDB Associate Developer",
      issuer: "MongoDB",
      date: "2025",
      logo: "https://images.credly.com/size/160x160/images/650ebdbe-d526-4b47-b186-c1ab516b5a7c/image.png",
      description:
        "Validated ability to integrate and manage MongoDB within applications, including querying, optimization, and operational best practices.",
      link: "https://www.credly.com/earner/earned/badge/6daa3a54-11f4-4452-8a2a-94cc70896d2b",
    },
    {
      id: 7,
      title: "GitHub Foundations",
      issuer: "GitHub",
      date: "2025",
      logo: "https://images.credly.com/size/160x160/images/024d0122-724d-4c5a-bd83-cfe3c4b7a073/image.png",
      description:
        "Verified foundational skills in GitHub repositories, commits, branching, markdown, and project workflow management.",
      link: "https://www.credly.com/earner/earned/badge/7d44d3bd-aa4a-484b-a534-c01b61194420",
    },
    {
      id: 6,
      title: "Postman API Fundamentals",
      issuer: "Postman",
      date: "2025",
      logo:
        "https://images.credly.com/size/160x160/images/26dbd779-e071-43ff-9b0e-510352de89af/assertion-CdZ2DY0IQ9aWUkVcDgmNyg_cached_image_20250713-28-2zn3kd.png",
      description:
        "Demonstrates skills in sending API requests, environments, test scripts, collections, and API collaboration workflows.",
      link: "https://badges.parchment.com/public/assertions/CdZ2DY0IQ9aWUkVcDgmNyg",
    },
    {
      id: 5,
      title: "Oracle Java Foundations",
      issuer: "Oracle",
      date: "2025",
      logo: "https://education.oracle.com/file/general/Oracle-Explorer-Badge.png",
      description:
        "Covers Java basics including OOP concepts, syntax, loops, data types, debugging, and foundational Java programming skills.",
      link: "",
    },
    {
      id: 4,
      title: "IBM Data Foundations",
      issuer: "IBM",
      date: "2025",
      logo:
        "https://images.credly.com/size/160x160/images/edaf0f19-2df0-4759-8871-7b1b44687f53/image.png",
      description:
        "Validates understanding of data governance, integration, analytics, and IBM data management tools and platforms.",
      link: "https://www.credly.com/earner/earned/badge/5e63a2e3-af4a-4d42-a303-ca51a80a233b",
    },
    {
      id: 3,
      title: "Cisco – Introduction to Data Science",
      issuer: "Cisco",
      date: "2025",
      logo:
        "https://images.credly.com/size/160x160/images/b38a42e0-dc58-4ce2-b6c0-28d978e8aaad/image.png",
      description:
        "Foundational knowledge of Data Analytics, Data Engineering, Data Science, and AI/ML job roles.",
      link: "https://www.credly.com/earner/earned/badge/3ecbdf57-97b4-45f8-9e1b-9ca8a19f8b5e",
    },
    {
      id: 2,
      title: "Java Data Structures & Algorithms",
      issuer: "Udemy",
      date: "2025",
      logo:
        "https://tse4.mm.bing.net/th/id/OIP.EweNNyT9iBo2IElwKTxJ0QHaGE?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
      description:
        "Covers arrays, linked lists, trees, graphs, stacks, queues, sorting, searching, and time complexity analysis in Java.",
      link: "https://udemy-certificate.s3.amazonaws.com/image/UC-ee31abc7-a330-4262-bbcb-c5d26c926de3.jpg?v=1739683801000",
    },
    {
      id: 1,
      title: "Build a Backend REST API with Node.js",
      issuer: "Udemy",
      date: "2025",
      logo:
        "https://tse4.mm.bing.net/th/id/OIP.EweNNyT9iBo2IElwKTxJ0QHaGE?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
      description:
        "Built complete REST APIs using Node.js, Express, MongoDB, authentication, middleware, CRUD, and deployments.",
      link: "https://udemy-certificate.s3.amazonaws.com/image/UC-f8251abe-dbd1-4e78-8fd0-46dc2fd849b8.jpg?v=1736065261000",
    },
  ];

  return (
    <section id="certificates" className="bg-background py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-foreground mb-12">
          My <span className="text-primary">Certificates</span>
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="bg-card rounded-lg shadow hover:shadow-lg cursor-pointer transition hover:scale-105 p-6 flex flex-col items-center border border-border"
            >
              <img
                src={cert.logo}
                alt={cert.title}
                className="w-20 h-20 object-cover rounded-lg mb-4"
              />
              <h3 className="text-base font-semibold text-foreground text-center line-clamp-2">
                {cert.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">{cert.issuer}</p>
            </div>
          ))}
        </div>

        {selectedCert && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-card rounded-lg max-w-md w-full p-6 relative shadow-lg border border-border">
              <button
                className="absolute top-4 right-4 text-muted-foreground text-2xl hover:text-foreground"
                onClick={() => setSelectedCert(null)}
              >
                ×
              </button>
              <img
                src={selectedCert.logo}
                alt={selectedCert.title}
                className="w-24 h-24 object-cover rounded-lg mb-4 mx-auto"
              />
              <h3 className="text-xl font-bold text-foreground text-center mb-2">
                {selectedCert.title}
              </h3>
              <p className="text-xs text-muted-foreground text-center mb-3">
                {selectedCert.issuer} • {selectedCert.date}
              </p>
              <p className="text-muted-foreground text-sm mb-4">{selectedCert.description}</p>
              {selectedCert.link && selectedCert.link !== '#' && (
                <a
                  href={selectedCert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg shadow hover:shadow-lg transition text-center text-sm"
                >
                  Verify Certificate
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
