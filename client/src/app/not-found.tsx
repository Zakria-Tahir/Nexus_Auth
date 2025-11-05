"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Telescope } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4 text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-xl border border-white/10 text-center w-full max-w-sm"
      >
        <Telescope
          size={80}
          className="text-purple-400 mx-auto mb-6 animate-pulse"
        />
        <h1 className="text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          404
        </h1>
        <p className="text-xl text-gray-400 mb-6">
          Oops! The page you were looking for couldn't be found.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Link
            href="/"
            className="inline-block px-8 py-3 bg-purple-600 rounded-xl hover:bg-purple-700 transition-colors font-semibold text-white"
          >
            Go Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
