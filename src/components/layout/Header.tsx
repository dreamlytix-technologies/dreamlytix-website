"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#implementation", label: "About", isContact: false, mobileOnly: false },
    { href: "#solutions", label: "Solutions", isContact: false, mobileOnly: false },
    { href: "#school-product", label: "Product", isContact: false, mobileOnly: false },
    { href: "#services", label: "Services", isContact: false, mobileOnly: false },
    { href: "#portfolio", label: "Projects", isContact: false, mobileOnly: false },
    { href: "#tools", label: "Tools", isContact: false, mobileOnly: true },
    { href: "#faq", label: "FAQs", isContact: false, mobileOnly: false },
    { href: "#contact", label: "Get in Quote", isContact: true, mobileOnly: false },
  ].map((link) => ({
    ...link,
    href: isHomePage ? link.href : `/${link.href}`,
  }));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || !isHomePage ? "py-3 bg-gray-900 shadow-lg" : "py-6 bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group -ml-3">
            <Image
              src="/images/hero-logo.png"
              alt="Dreamlytix Logo"
              width={72}
              height={64}
              className="-mr-3"
              priority
            />
            <div className="flex flex-col leading-tight">
              <div className="text-xl sm:text-2xl font-bold">
                <span className="text-white transition-colors">Dream</span>
                <span className="gradient-text-primary">lytix</span>
              </div>
              <span className="text-xs text-center text-gray-500 tracking-wide">
                You Dream, We Build.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center space-x-6 text-sm font-semibold">
            {navLinks.filter((link) => !link.mobileOnly).map((link) => (
              <li key={link.href}>
                {link.isContact ? (
                  <a
                    href={link.href}
                    className="px-6 py-2.5 rounded-full bg-gradient-primary text-white hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
                  >
                    {link.label}
                  </a>
                ) : (
                  <a
                    href={link.href}
                    className="relative text-gray-300 hover:text-orange-500 transition-colors group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-300"></span>
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white hover:text-orange-500 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden mt-6 glass-dark rounded-2xl p-6 animate-slideUp"
          >
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  {link.isContact ? (
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-center px-5 py-3 mt-4 rounded-full bg-gradient-primary text-white font-semibold shadow-lg shadow-blue-500/20"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-gray-400 hover:text-orange-500 font-medium transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
