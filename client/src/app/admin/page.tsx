"use client";

import { useEffect, useState } from "react";
import apiFetch from "../lib/api";
import {
  User as UserIcon,
  Mail,
  Shield,
  Trash2,
  Edit,
  Loader2,
  UserX,
} from "lucide-react";
import { motion } from "framer-motion";

interface User {
  id: string;
  email: string;
  role: string;
}

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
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

  const deleteUser = async (id: string) => {
    if (
      !confirm(
        "Are you sure you want to delete this user? This action cannot be undone."
      )
    )
      return;
    try {
      const token = sessionStorage.getItem("token");
      await apiFetch(`/user/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(users.filter((u) => u.id !== id));
    } catch (err: any) {
      setError(err.message);
    }
  };

  const updateRole = async (id: string, newRole: string) => {
    try {
      const token = sessionStorage.getItem("token");
      await apiFetch(`/user/${id}/role`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role: newRole }),
      });
      setUsers(users.map((u) => (u.id === id ? { ...u, role: newRole } : u)));
    } catch (err: any) {
      setError(err.message);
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
          <p className="mt-4 text-lg font-medium">Loading user data...</p>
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
          Admin Dashboard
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
              {/* User Info Section */}
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-purple-500/20">
                  <UserIcon size={24} className="text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white truncate max-w-[200px]">
                    {user.name}
                  </h3>
                  <p className="text-sm text-gray-400">Email: {user.email}</p>
                  <p className="text-sm text-gray-400">
                    ID: {user.id.slice(0, 8)}...
                  </p>
                </div>
              </div>

              {/* Role and Actions Section */}
              <div className="w-full flex flex-col space-y-4">
                <div className="flex items-center space-x-2 text-gray-300">
                  <Shield size={18} />
                  <span className="font-medium">Current Role: </span>
                  <span
                    className={`font-semibold ${
                      user.role === "admin"
                        ? "text-red-400"
                        : user.role === "moderator"
                        ? "text-yellow-400"
                        : "text-blue-400"
                    }`}
                  >
                    {user.role.toUpperCase()}
                  </span>
                </div>

                <div className="flex items-center space-x-2 w-full">
                  <Edit size={18} className="text-gray-400" />
                  <span className="font-medium text-gray-300">
                    Update Role:
                  </span>
                  <select
                    value={user.role}
                    onChange={(e) => updateRole(user.id, e.target.value)}
                    className="flex-grow ml-2 p-2 rounded-lg border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="user">User</option>
                    <option value="moderator">Moderator</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <div className="w-full flex justify-end">
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold transition duration-300"
                  >
                    <Trash2 size={18} />
                    <span>Delete User</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
