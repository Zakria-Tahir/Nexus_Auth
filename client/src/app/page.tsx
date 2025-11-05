"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import AdminPage from "./admin/page";
import ModPage from "./mod/page";
import Loader from "@/app/components/loader";
import { motion } from "framer-motion";
import { User, Rocket } from "lucide-react";

export default function HomePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoaded, setIsLoaded] = useState(false);

  // Wait for the auth state to be determined
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return <Loader />;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-xl border border-white/10 text-center w-full max-w-sm"
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            You must be logged in to view this page.
          </h2>
          <motion.button
            onClick={() => router.push("/login")}
            className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold transition duration-300 flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Go to Login</span>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // Render the appropriate page based on user role
  const renderDashboard = () => {
    switch (user.role) {
      case "admin":
        return <AdminPage />;
      case "moderator":
        return <ModPage />;
      case "user":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4 text-white"
          >
            <div className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-xl border border-white/10 text-center w-full max-w-lg">
              <div className="flex flex-col items-center mb-6">
                <Rocket
                  size={64}
                  className="text-purple-400 mb-4 animate-bounce-slow"
                />
                <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                  Welcome to Your Dashboard
                </h1>
                <p className="text-gray-400 mt-2">
                  Hello,{" "}
                  <span className="text-white font-semibold">
                    {user.name || user.email}
                  </span>
                  ! You're logged in.
                </p>
              </div>

              <motion.button
                onClick={() => router.push("/user/profile")}
                className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold transition duration-300 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <User size={20} />
                <span>View Profile</span>
              </motion.button>
            </div>
          </motion.div>
        );
      default:
        // Handle unexpected roles gracefully
        return (
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4 text-white">
            <div className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-xl border border-white/10 text-center w-full max-w-md">
              <h2 className="text-xl font-bold text-red-400 mb-4">
                Access Denied
              </h2>
              <p className="text-gray-400">
                Your role does not have a defined dashboard view.
              </p>
            </div>
          </div>
        );
    }
  };

  return <main>{renderDashboard()}</main>;
}
