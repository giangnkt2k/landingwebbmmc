"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const Menu: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Trang chủ", href: "https://bmmc.vn/" },
    { label: "Dịch vụ Website", href: "/dich-vu-xay-dung-website/" }, // Current page
    { label: "Giới thiệu", href: "https://bmmc.vn/ve-chung-toi/" },
    { label: "Liên hệ", href: "https://bmmc.vn/lien-he/" },
  ];

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMenuItemClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 
        transition-all duration-300 ease-in-out
        ${isScrolled ? "backdrop-blur-md shadow-lg border-b" : "bg-transparent"}
      `}
      style={{
        backgroundColor: isScrolled ? "rgba(13, 15, 20, 0.95)" : "transparent",
        borderColor: isScrolled ? "rgba(255, 255, 255, 0.1)" : "transparent",
      }}
    >
      <nav className="container-max">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", duration: 0.8, ease: "power2.out" }}
            className="flex-shrink-0"
          >
            <a
              href="/dich-vu-xay-dung-website/"
              className="flex items-center"
              onClick={handleMenuItemClick}
            >
              <Image
                src="/bm-logo.svg"
                alt="BM Agency Logo"
                width={32}
                height={32}
                className="w-8 h-8 rounded-lg mr-2 flex-shrink-0"
                priority
              />
              <span
                className="text-xl font-bold transition-colors duration-300 text-primary"
                style={{ color: "var(--text-primary)" }}
              >
                BM Agency
              </span>
            </a>
          </motion.div>

          {/* Desktop Menu */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", duration: 0.8, ease: "power2.out" }}
            className="hidden md:block"
          >
            <div className="ml-10 flex items-baseline space-x-6">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="
                    px-4 py-2 rounded-lg text-sm font-medium
                    transition-all duration-300 ease-in-out
                    hover:scale-105 text-primary hover:bg-white/10
                  "
                  style={{
                    color: "var(--text-primary)",
                    borderRadius: "var(--radius-btn)",
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={handleMobileMenuToggle}
              className="inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset transition-all duration-300 text-primary hover:bg-white/10"
              style={{
                color: "var(--text-primary)",
                focusRingColor: "var(--accent)",
              }}
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger icon with animation */}
              <div className="relative w-6 h-6">
                <span
                  className={`absolute block h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    isMobileMenuOpen ? "rotate-45 top-3" : "top-1"
                  }`}
                ></span>
                <span
                  className={`absolute block h-0.5 w-6 bg-current transform transition-all duration-300 top-3 ${
                    isMobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                ></span>
                <span
                  className={`absolute block h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    isMobileMenuOpen ? "-rotate-45 top-3" : "top-5"
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <div
          className={`
            md:hidden transition-all duration-300 ease-in-out overflow-hidden
            ${isMobileMenuOpen ? "max-h-95 opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div
            className={`
              px-2 pt-2 pb-3 space-y-1 rounded-b-lg
              ${
                isScrolled
                  ? "bg-white/95 backdrop-blur-md shadow-lg"
                  : "bg-gray-900/95 backdrop-blur-md"
              }
            `}
          >
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={handleMenuItemClick}
                className={`
                  block px-4 py-3 rounded-md text-base font-medium
                  transition-all duration-200 ease-in-out
                  ${
                    isScrolled
                      ? "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                      : "text-white hover:text-blue-300 hover:bg-white/10"
                  }
                `}
              >
                {item.label}
              </a>
            ))}

            {/* Mobile CTA Button */}
            <div className="pt-4">
              <a
                href="#contact"
                onClick={handleMenuItemClick}
                className="block w-full text-center px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Liên hệ ngay
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Menu;
