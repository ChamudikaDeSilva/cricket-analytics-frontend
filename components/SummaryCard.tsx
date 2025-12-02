'use client';

import { motion } from 'framer-motion';

interface SummaryCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  accent?: string; // Tailwind color class or hex
  children?: React.ReactNode; // small chart or icon
}

export default function SummaryCard({
  title,
  value,
  subtitle,
  accent = 'bg-indigo-500',
  children,
}: SummaryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className='flex flex-col justify-between p-4 sm:p-6 bg-black/20 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-indigo-500/30'
    >
      <div className='flex items-start justify-between gap-4'>
        <div>
          <div className='text-sm font-medium text-slate-300'>{title}</div>
          <div className='mt-1 text-2xl font-semibold text-white'>{value}</div>
          {subtitle && (
            <div className='mt-1 text-xs text-slate-400'>{subtitle}</div>
          )}
        </div>

        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${accent}`}
        >
          {/* optional small chart or icon */}
          {children}
        </div>
      </div>
    </motion.div>
  );
}
