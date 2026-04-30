"use client";

import { useBrand } from "@/context/BrandContext";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  Sparkles,
  X
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const { brandName } = useBrand();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "pt-3" : "pt-0"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Capsule Navbar */}
        <div
          className={cn(
            "transition-all duration-500 flex items-center justify-between px-5 sm:px-6 py-3",
            isScrolled
              ? "rounded-2xl border border-border bg-secondary shadow-lg"
              : "rounded-lg border-none bg-transparent"
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-muted-indigo text-white flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-105 transition-all duration-300">
              {brandName?.charAt(0)}
            </div>

            <div className="leading-tight">
              <h2 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
                {brandName}
              </h2>
              <p className="text-[11px] text-muted-foreground font-medium">
                Smart Digital Growth
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="https://simplagents.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-accent transition-all flex items-center gap-1"
            >
              SimplAgents <ArrowUpRight size={14} />
            </Link>
          </nav>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contact"
              className="button-primary px-5 py-2.5 text-sm shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Sparkles size={16} />
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden w-10 h-10 rounded-xl border border-border bg-background flex items-center justify-center shadow-sm"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 22, stiffness: 180 }}
              className="fixed top-0 right-0 h-dvh w-[320px] bg-sidebar z-50 shadow-lg border-l border-border flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-muted-indigo text-white flex items-center justify-center font-bold">
                    {brandName?.charAt(0)}
                  </div>
                  <span className="font-bold text-foreground">
                    {brandName}
                  </span>
                </div>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-xl hover:bg-accent flex items-center justify-center"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 px-5 py-6 space-y-2 overflow-y-auto">
                {[...navLinks].map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl font-medium text-foreground hover:bg-accent"
                  >
                    {item.name}
                  </Link>
                ))}

                <Link
                  href="https://simplagents.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl font-medium text-foreground hover:bg-accent"
                >
                  SimplAgents
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              {/* Footer CTA */}
              <div className="p-5 border-t border-border">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="button-primary w-full justify-center"
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}