"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, MessageSquare } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Handle system theme / stored theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Monitor scroll for styling navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const navLinks = [
    { name: "Início", path: "/#inicio" },
    { name: "Sobre", path: "/#sobre" },
    { name: "Especialidades", path: "/#especialidades" },
    { name: "Como Funciona", path: "/#como-funciona" },
    { name: "FAQ", path: "/#faq" },
    { name: "Contato", path: "/#contato" },
    { name: "Artigos", path: "/artigos" },
  ];

  const waMessage = encodeURIComponent("Olá Dra. Marta Dantas, vim através do seu site e gostaria de agendar uma consulta.");
  const waUrl = `https://wa.me/558399627830?text=${waMessage}`;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/#inicio" className="flex flex-col group">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-primary transition-colors group-hover:text-secondary dark:text-foreground">
              Dra. Marta Dantas
            </span>
            <span className="text-[10px] tracking-widest uppercase text-text-muted">
              Psicóloga Clínica • CRP 13/11044
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`text-sm font-medium transition-colors hover:text-secondary ${
                  pathname === link.path || (pathname === "/" && link.path.startsWith("/#"))
                    ? "text-primary dark:text-white"
                    : "text-text-muted hover:text-primary dark:hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Buttons (Desktop) */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-accent border border-transparent hover:border-border text-text-muted hover:text-primary transition-all"
              aria-label="Alternar tema"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white hover:bg-primary-hover font-medium rounded-full shadow-sm hover:shadow transition-all text-sm group"
            >
              <MessageSquare size={16} className="transition-transform group-hover:scale-110" />
              <span>Agendar Consulta</span>
            </a>
          </div>

          {/* Mobile Menu & Theme Toggle */}
          <div className="flex items-center lg:hidden space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-accent text-text-muted"
              aria-label="Alternar tema"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-accent text-text-muted"
              aria-label="Abrir menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-y-0 right-0 z-45 w-full max-w-xs bg-card-bg shadow-xl border-l border-border p-6 transition-all duration-300 ease-in-out lg:hidden transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold text-primary dark:text-foreground">
              Menu
            </span>
            <span className="text-[10px] text-text-muted uppercase">Dra. Marta Dantas</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-md hover:bg-accent text-text-muted"
            aria-label="Fechar menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-base font-medium py-2 border-b border-border/40 transition-colors hover:text-secondary ${
                pathname === link.path
                  ? "text-primary dark:text-white"
                  : "text-text-muted"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-white hover:bg-primary-hover font-medium rounded-full shadow-sm transition-all mt-4"
          >
            <MessageSquare size={18} />
            <span>Agendar Consulta</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
