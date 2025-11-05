"use client";

import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/10 flex flex-col items-center justify-center space-y-4"
      >
        <Loader2 className="h-12 w-12 text-purple-400 animate-spin" />
        <p className="text-white text-lg font-medium">Loading...</p>
      </motion.div>
    </div>
  );
}
