'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaUserCircle } from 'react-icons/fa';
import { usePathname } from "next/navigation";
import { Span } from 'next/dist/trace';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Projects', href: '#projects' },
    { name: 'Activities', href: '#activity' },
    { name: 'Contact', href: '#contact' },
    { name: 'Blogs', href: '/blogs' },
  ];

  const getHref = (href: string) => {
    const isHome = pathname === "/";

    // if home → keep hash scroll
    if (isHome && href.startsWith("#")) return href;

    // if NOT home → redirect to home with hash
    if (!isHome && href.startsWith("#")) return `/${href}`;

    return href;
  };
  return (
    <header className="fixed top-0 left-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-4 flex justify-between items-center">

        {/* Logo */}
        <a href="/" className="flex items-center space-x-3 group">
          <div className="bg-foreground text-background rounded-2xl px-4 py-3 shadow-md inline-flex flex-col items-center justify-center leading-none">
            <span className="text-lg font-bold tracking-tight">
              ZentroX
            </span>

            <span className="text-[10px] text-background/70 mt-1">
              v2.0
            </span>
          </div>
          <div className="hidden sm:block leading-tight">
            <h1 className="text-base font-bold text-foreground">
              Thulasidharan
            </h1>
            <p className="text-xs text-muted-foreground">
              Full Stack Developer
            </p>
            
          </div>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex space-x-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={getHref(link.href)}
              className="px-4 py-2 text-sm text-foreground hover:bg-muted rounded-lg transition-all font-medium"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-3xl text-foreground"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="lg:hidden bg-background border-t border-border">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={getHref(link.href)}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-sm text-foreground hover:bg-muted transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
