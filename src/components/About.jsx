import { FaDownload } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-20 bg-gray-50"
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* Title */}
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          About <span className="text-blue-600">Me</span>
        </h2>

        {/* Subtitle */}
        <h3 className="text-xl font-semibold text-gray-700 mb-6">
          Tech Support Intern • Software Developer • Problem Solver
        </h3>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto">
          Hi! I'm <span className="font-semibold">Dharan</span>, a passionate
          Software Developer focused on backend systems, microservices,
          responsive applications, and intuitive user experiences.
        </p>

        {/* Info Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Personal Info */}
          <div className="bg-white p-6 rounded-xl shadow-md border">

            <h4 className="text-lg font-semibold text-gray-800 mb-3">
              Work Experience
            </h4>

            <div className="text-left">
              <p className="text-gray-700 mb-4 text-left">
                <span className="font-semibold">Current Job:</span>
              </p> 

              <div className="border-l-4 border-blue-600 pl-4 space-y-6">
                <p className="text-gray-700 mb-4 text-left">
                  &nbsp;Tech Support Intern @ Icanio Technologies Inc.
                  &nbsp;(Aug 2025 - Present)
                </p> 
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-800 mb-3">
              Personal Information
            </h4>

            <div className="space-y-2 text-gray-700 text-left">
              <p><span className="font-semibold">Name:</span> Dharan SDC</p>
              <p><span className="font-semibold">Email:</span> dharanpostmail@gmail.com</p>
              <p><span className="font-semibold">Phone:</span> +91 95145 48097</p>
              <p><span className="font-semibold">Location:</span> Tamil Nadu, India</p>
            </div>
          </div>

          {/* Work & Education */}
          <div className="bg-white p-6 rounded-xl shadow-md border">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">
              Education
            </h4>

            {/* Education Timeline */}
            <div className="text-left">

              <div className="border-l-4 border-blue-600 pl-4 space-y-6">

                {/* MCA */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    MCA — Master of Computer Applications
                  </h4>
                  <p className="text-blue-600 font-medium">
                    Kongu Engineering College,Erode
                  </p>
                  <p className="text-gray-600 text-sm">2024 — Present</p>
                </div>

                {/* BSc or UG */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    BCA — Bachelor of Computer Applications
                  </h4>
                  <p className="text-blue-600 font-medium">
                    Apollo Arts & Science college,Chennai
                  </p>
                  <p className="text-gray-600 text-sm">2021 — 2024</p>
                </div>

                {/* School */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    HSC — Higher Secondary Education
                  </h4>
                  <p className="text-blue-600 font-medium">
                    S Murugaiyan Memorial Model Hr Sec School,Thiruvannamalai
                  </p>
                  <p className="text-gray-600 text-sm">2019 — 2021</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resume Button */}
        <a
          href="/Dharan-Resume.pdf"
          download
          className="mt-10 inline-flex items-center px-8 py-3 bg-blue-600 text-white text-lg font-medium rounded-lg shadow hover:bg-blue-700 transition"
        >
          <FaDownload className="mr-2" /> Download Resume
        </a>
      </div>
    </section>
  );
}
