"use client";

import { useBrand } from "@/context/BrandContext";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  FaFacebook as Facebook,
  FaInstagram as Instagram,
  FaLinkedin as Linkedin,
  FaTwitter as Twitter,
} from "react-icons/fa";

export function Footer() {
  const { brandName } = useBrand();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[rgb(var(--soft-black))] text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--muted-indigo))] flex items-center justify-center text-white font-bold text-lg shadow-md">
                {brandName.charAt(0)}
              </div>

              <span className="font-bold text-2xl tracking-tight text-white">
                {brandName}
              </span>
            </Link>

            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Empowering businesses with AI automation, smart workflows, and
              next-generation SimplAgents technology.
            </p>

            {/* Social */}
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-[rgb(var(--teal))] hover:text-black transition-all flex items-center justify-center"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-lg">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-[rgb(var(--teal))]"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-[rgb(var(--teal))]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* External Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-lg">
              Platforms
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  href="https://simplagents.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[rgb(var(--teal))] inline-flex items-center gap-2"
                >
                  SimplAgents <ExternalLink size={14} />
                </Link>
              </li>

              <li>
                <Link
                  href="https://app.simplagents.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[rgb(var(--teal))] inline-flex items-center gap-2"
                >
                  App Website <ExternalLink size={14} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-lg">
              Stay Updated
            </h3>

            <p className="text-sm text-gray-400 mb-4">
              Get updates about new AI tools and features.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-800 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[rgb(var(--teal))]"
              />

              <button
                type="submit"
                className="bg-[rgb(var(--teal))] hover:brightness-110 text-black font-semibold px-4 py-3 rounded-xl transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-sm">
          <p className="text-gray-400 text-center md:text-left">
            © {currentYear} {brandName}. All rights reserved.
          </p>

          <p className="text-gray-500 text-center md:text-right">
            Powered by SimplAgents & AI Innovation
          </p>
        </div>
      </div>
    </footer>
  );
}