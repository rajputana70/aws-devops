'use client';

import { motion } from 'framer-motion';
import { BookOpen, BarChart3, Award, Settings, LogOut, Home } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  onLogout: () => void;
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/dashboard/courses', label: 'Courses', icon: BookOpen },
  { href: '/dashboard/progress', label: 'Progress', icon: BarChart3 },
  { href: '/dashboard/certificates', label: 'Certificates', icon: Award },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ onLogout }: SidebarProps) {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className="w-64 bg-[#1A1A1A] border-r border-[#2A2A2A] h-screen sticky top-0 flex flex-col p-6"
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold bg-gradient-to-r from-[#B600A8] to-[#7621B0] bg-clip-text text-transparent">
          DevOps Pro
        </h1>
        <p className="text-xs text-[#8B92A8] mt-1">Cloud Engineering Bootcamp</p>
      </motion.div>

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-[#B600A8]/20 text-[#B600A8] border border-[#B600A8]/30'
                    : 'text-[#8B92A8] hover:text-[#D7E2EA] hover:bg-[#2A2A2A]/50'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Logout button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={onLogout}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#FF4757] hover:bg-[#FF4757]/10 transition-all border border-[#2A2A2A] hover:border-[#FF4757]/30"
      >
        <LogOut size={20} />
        <span className="text-sm font-medium">Logout</span>
      </motion.button>
    </motion.aside>
  );
}
