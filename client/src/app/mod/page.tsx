"use client";

import { useEffect, useState } from "react";
import apiFetch from "../lib/api";
import { User as UserIcon, Mail, Shield, UserX, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface User {
  id: string;
  email: string;
  role: string;
}

export default function ModPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = sessionStorage.getItem("token");

      if (!token) {
        throw new Error("No token found, please log in.");
      }

      const data = await apiFetch("/user", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
        <div className="flex flex-col items-center text-white">
          <Loader2 className="h-10 w-10 animate-spin text-purple-400" />
          <p className="mt-4 text-lg font-medium">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-xl w-full max-w-lg text-center">
          <div className="flex flex-col items-center">
            <UserX className="h-12 w-12 text-red-400" />
            <h2 className="text-xl font-bold text-white mt-4">Error</h2>
            <p className="mt-2 text-red-300">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="w-full max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-10 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 animate-fade-in-down">
          <UserIcon className="inline-block mr-2 text-white" size={36} />
          Moderator Dashboard
        </h1>

        <motion.div
          className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {users.map((user) => (
            <motion.div
              key={user.id}
              className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/10 flex flex-col items-start space-y-4 transition-transform "
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-purple-500/20">
                  <UserIcon size={24} className="text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    User: {user.name}
                  </h3>{" "}
                  <p className="text-sm text-gray-400">Email: {user.email}</p>
                  <p className="text-sm text-gray-400">
                    ID: {user.id.slice(0, 8)}
                  </p>
                </div>
              </div>
              <div className="w-full">
                <div className="flex items-center space-x-2 text-gray-300">
                  <Mail size={18} />
                  <span className="truncate">{user.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300 mt-2">
                  <Shield size={18} />
                  <span
                    className={`font-semibold ${
                      user.role === "admin"
                        ? "text-red-400"
                        : user.role === "mod"
                        ? "text-yellow-400"
                        : "text-blue-400"
                    }`}
                  >
                    {user.role.toUpperCase()}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
