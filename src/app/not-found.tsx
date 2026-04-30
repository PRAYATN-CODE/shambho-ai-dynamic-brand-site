"use client";

import Link from "next/link";
import { useBrand } from "@/context/BrandContext";
import { motion } from "framer-motion";

export default function NotFound() {
  const { brandName } = useBrand();

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            404
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Page Not Found</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
            Oops! The page you are looking for doesn't exist or has been moved from {brandName}.
          </p>
          
          <Link 
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-gray-900 text-white font-medium hover:bg-indigo-600 transition-all shadow-lg hover:shadow-xl"
          >
            Return to Homepage
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
