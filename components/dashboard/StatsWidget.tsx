'use client';

import { motion } from 'framer-motion';
import React from 'react';

interface StatsWidgetProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subtext?: string;
  color?: 'magenta' | 'purple' | 'blue';
  delay?: number;
}

const colorClasses = {
  magenta: 'from-[#B600A8] to-[#FF4757] shadow-[#B600A8]/20',
  purple: 'from-[#7621B0] to-[#B600A8] shadow-[#7621B0]/20',
  blue: 'from-[#00d9ff] to-[#7621B0] shadow-[#00d9ff]/20',
};

export function StatsWidget({
  icon,
  label,
  value,
  subtext,
  color = 'magenta',
  delay = 0,
}: StatsWidgetProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="relative group"
    >
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-r ${colorClasses[color]} rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity`} />

      {/* Card */}
      <div className="relative bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#B600A8]/50 transition-colors">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-[#8B92A8] text-sm font-medium">{label}</p>
            <p className="text-3xl font-bold text-[#D7E2EA] mt-2">{value}</p>
            {subtext && <p className="text-xs text-[#8B92A8] mt-2">{subtext}</p>}
          </div>
          <div className="p-3 bg-gradient-to-r from-[#B600A8] to-[#7621B0] rounded-lg text-white">
            {icon}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
