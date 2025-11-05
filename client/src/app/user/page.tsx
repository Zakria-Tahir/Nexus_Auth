"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User as UserIcon, Mail, Shield, Edit } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function UserProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const userData = sessionStorage.getItem("user");

    if (!userData) {
      router.push("/login");
      return;
    }

    try {
      setUser(JSON.parse(userData));
    } catch (e) {
      console.error("Failed to parse user data from sessionStorage", e);
      router.push("/login");
    }
  }, [router]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4 text-white">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-md border border-white/10"
      >
        <div className="flex flex-col items-center text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 0.2,
            }}
            className="p-4 rounded-full bg-purple-500/20 mb-4"
          >
            <UserIcon size={48} className="text-purple-400" />
          </motion.div>
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            My Profile
          </h1>
          <p className="text-gray-400 mt-2">
            Welcome back, {user.name.split(" ")[0]}!
          </p>
        </div>

        <div className="space-y-6">
          <InfoCard icon={<UserIcon />} label="Name" value={user.name} />
          <InfoCard icon={<Mail />} label="Email" value={user.email} />
          <InfoCard icon={<Shield />} label="Role" value={user.role} />
        </div>

        <motion.button
          onClick={() => router.push("/user/update-profile")}
          className="mt-8 w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold transition duration-300 flex items-center justify-center space-x-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Edit size={20} />
          <span>Update Profile</span>
        </motion.button>
      </motion.div>
    </div>
  );
}

// Reusable component for displaying user information
interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ icon, label, value }) => {
  return (
    <div className="bg-white/5 backdrop-blur-md p-4 rounded-xl flex items-center space-x-4">
      <div className="p-2 rounded-full bg-gray-700/50 text-purple-400">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-400">{label}</p>
        <p className="text-lg font-bold text-white">{value}</p>
      </div>
    </div>
  );
};
