'use client';

import { useState } from 'react';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Contact() {
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setShowToast(true);
        form.reset();
        setTimeout(() => setShowToast(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <section id="contact" className="bg-foreground/5 py-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
        {/* Left: Contact Info */}
        <div className="space-y-8">
          <h2 className="text-4xl font-bold text-foreground">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <FiMapPin className="text-primary text-2xl" />
              <span className="text-foreground">Tamil Nadu, India</span>
            </div>
            <div className="flex items-center gap-4">
              <FiMail className="text-primary text-2xl" />
              <span className="text-foreground">dharanpostmail@gmail.com</span>
            </div>
            <div className="flex items-center gap-4">
              <FiPhone className="text-primary text-2xl" />
              <span className="text-foreground">+91 95145 48097</span>
            </div>
          </div>

          <div className="flex gap-6 text-2xl">
            <a href="https://github.com/dharan-sdc" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/thulasidharan-p/" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <form onSubmit={handleSubmit} className="bg-card p-8 rounded-lg shadow border border-border flex flex-col gap-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            rows={5}
            className="px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          ></textarea>
          <button
            type="submit"
            className="bg-primary hover:shadow-lg transition text-primary-foreground font-semibold px-6 py-3 rounded-lg"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>

      {showToast && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg">
          Message sent successfully!
        </div>
      )}
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-6 text-center mt-auto">
      <p className="text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold">Dharan</span> — All rights reserved
      </p>
      <p className="text-sm opacity-80">
        Powered by <span className="font-semibold">Synix</span>
      </p>
    </footer>
  );
}
