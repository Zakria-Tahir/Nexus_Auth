"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, Settings, LogOut } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter(); // Import useRouter
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = () => {
    if (window.scrollY > lastScrollY && window.scrollY > 200) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = user
    ? [
        { name: "Home", href: "/", icon: Home },
        { name: "Profile", href: "/user/", icon: User },
        {
          name: "Update Profile",
          href: "/user/update-profile",
          icon: Settings,
        },
      ]
    : [
        { name: "Login", href: "/login", icon: LogOut },
        { name: "Register", href: "/register", icon: User },
      ];

  const isActive = (href: string) => pathname === href;

  const handleLogout = () => {
    logout();
    router.push("/"); // Redirect to the home page after logging out
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className=" top-0 z-50 w-full bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo/Brand */}
              <div className="flex-shrink-0">
                <Link href="/" className="flex items-center space-x-2">
                  <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                    Nexus
                  </span>
                </Link>
              </div>

              {/* Navigation Links */}
              <div className="flex items-center space-x-6">
                <div className="flex space-x-4">
                  {navLinks.map((link) => (
                    <Link key={link.name} href={link.href}>
                      <motion.div
                        className={`flex items-center space-x-2 py-2 px-3 rounded-full text-sm font-medium transition-colors ${
                          isActive(link.href)
                            ? "bg-purple-600/50 text-white"
                            : "text-gray-300 hover:text-white hover:bg-white/10"
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <link.icon size={18} />
                        <span>{link.name}</span>
                      </motion.div>
                    </Link>
                  ))}
                  {user && (
                    <motion.button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 py-2 px-3 rounded-full text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
