"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  User as UserIcon,
  Mail,
  Shield,
  Edit,
  KeyRound,
  Save,
  Loader2,
  Info,
  AlertCircle,
} from "lucide-react";
import PasswordInput from "@/app/components/PasswordInput";
import apiFetch from "@/app/lib/api";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface MessageProps {
  message: string;
  type: "success" | "error";
}

// Reusable component for displaying messages
const Message: React.FC<MessageProps> = ({ message, type }) => {
  const icon = type === "success" ? <Info /> : <AlertCircle />;
  const color = type === "success" ? "text-green-400" : "text-red-400";
  const bgColor = type === "success" ? "bg-green-400/10" : "bg-red-400/10";

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center space-x-2 p-4 rounded-xl ${bgColor} ${color} font-medium`}
    >
      {icon}
      <span>{message}</span>
    </motion.div>
  );
};

export default function UpdateProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  // This would ideally come from a context provider, but we'll simulate fetching from storage
  useEffect(() => {
    const userData = sessionStorage.getItem("user");
    const userToken = sessionStorage.getItem("token");

    if (!userData || !userToken) {
      router.push("/login");
      return;
    }

    try {
      setUser(JSON.parse(userData));
      setToken(userToken);
    } catch (e) {
      console.error("Failed to parse user data from sessionStorage", e);
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    if (user) {
      setForm({ name: user.name, email: user.email });
    }
  }, [user]);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (
    val: string,
    field: "currentPassword" | "newPassword"
  ) => {
    setPasswordForm({ ...passwordForm, [field]: val });
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!token) {
      setMessage("User not authenticated.");
      setMessageType("error");
      setLoading(false);
      return;
    }

    try {
      const updatedUser = await apiFetch("/profile/me", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: form.name, email: form.email }),
      });
      // In a real app, you would update the user context here
      sessionStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setMessage("Profile info updated successfully!");
      setMessageType("success");
    } catch (err: any) {
      setMessage(err.message || "Profile update failed.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      setMessage("Please fill both password fields to update.");
      setMessageType("error");
      setLoading(false);
      return;
    }

    if (!token) {
      setMessage("User not authenticated.");
      setMessageType("error");
      setLoading(false);
      return;
    }

    try {
      const updatedUser = await apiFetch("/profile/me", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });
      // In a real app, you would update the user context here
      sessionStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setMessage("Password updated successfully!");
      setMessageType("success");
      setPasswordForm({ currentPassword: "", newPassword: "" });
    } catch (err: any) {
      setMessage(err.message || "Password update failed.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-2xl border border-white/10"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Update Profile
          </h1>
          <p className="text-gray-400 mt-2">
            Manage your personal information and password
          </p>
        </div>

        {message && <Message message={message} type={messageType} />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {/* Profile Info Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-lg"
          >
            <div className="flex items-center space-x-2 text-white mb-6">
              <UserIcon size={20} className="text-purple-400" />
              <h2 className="text-xl font-semibold">Update Info</h2>
            </div>
            <form onSubmit={handleProfileSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-200">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleProfileChange}
                  className="mt-1 w-full p-3 rounded-xl border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-200">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleProfileChange}
                  className="mt-1 w-full p-3 rounded-xl border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold transition duration-300 disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <Save />
                    <span>Update Info</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Password Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-lg"
          >
            <div className="flex items-center space-x-2 text-white mb-6">
              <KeyRound size={20} className="text-purple-400" />
              <h2 className="text-xl font-semibold">Update Password</h2>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              <PasswordInput
                label="Current Password"
                password={passwordForm.currentPassword}
                setPassword={(val) =>
                  handlePasswordChange(val, "currentPassword")
                }
              />
              <PasswordInput
                label="New Password"
                password={passwordForm.newPassword}
                setPassword={(val) => handlePasswordChange(val, "newPassword")}
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold transition duration-300 disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <Save />
                    <span>Update Password</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
