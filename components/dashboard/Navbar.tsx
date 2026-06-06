'use client';

import { motion } from 'framer-motion';
import { Bell, Settings, User } from 'lucide-react';

interface NavbarProps {
  userName: string;
}

export function Navbar({ userName }: NavbarProps) {
  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 bg-[#0C0C0C] border-b border-[#2A2A2A] px-6 py-4 flex items-center justify-between z-40"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <p className="text-[#8B92A8] text-sm">Welcome back,</p>
        <p className="text-[#D7E2EA] font-semibold">{userName}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-4"
      >
        <button className="p-2 hover:bg-[#2A2A2A] rounded-lg transition-colors text-[#8B92A8] hover:text-[#D7E2EA]">
          <Bell size={20} />
        </button>
        <button className="p-2 hover:bg-[#2A2A2A] rounded-lg transition-colors text-[#8B92A8] hover:text-[#D7E2EA]">
          <Settings size={20} />
        </button>
        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#B600A8] to-[#7621B0] flex items-center justify-center">
          <User size={20} className="text-white" />
        </div>
      </motion.div>
    </motion.nav>
  );
}
