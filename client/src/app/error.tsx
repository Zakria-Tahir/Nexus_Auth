"use client";

import { AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

type Props = { message: string };

export default function ErrorMessage({ message }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-red-400/10 backdrop-blur-md text-red-400 border border-red-400/20 px-6 py-4 rounded-xl shadow-lg flex items-center space-x-3 mb-4"
    >
      <AlertCircle size={24} />
      <p className="font-medium">{message}</p>
    </motion.div>
  );
}
