import React from 'react';
import { motion } from 'framer-motion';

const themes = {
  blue: {
    bg: 'bg-blue-50/50 hover:bg-blue-50/70',
    iconBg: 'bg-blue-600 text-white',
    ring: 'ring-blue-100'
  },
  emerald: {
    bg: 'bg-emerald-50/50 hover:bg-emerald-50/70',
    iconBg: 'bg-emerald-500 text-white',
    ring: 'ring-emerald-100'
  },
  indigo: {
    bg: 'bg-indigo-50/50 hover:bg-indigo-50/70',
    iconBg: 'bg-indigo-600 text-white',
    ring: 'ring-indigo-100'
  },
  amber: {
    bg: 'bg-amber-50/50 hover:bg-amber-50/70',
    iconBg: 'bg-amber-500 text-white',
    ring: 'ring-amber-100'
  }
};

const DashboardCard = ({
  title,
  value,
  trend,
  trendType = "neutral", // "up" | "down" | "neutral"
  icon: Icon,
  theme = 'blue'
}) => {
  const currentTheme = themes[theme] || themes.blue;

  const trendColors = {
    up: 'text-emerald-600',
    down: 'text-red-500',
    neutral: 'text-slate-400'
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`
        p-5 rounded-2xl bg-white border border-slate-100 shadow-soft
        transition-all duration-300 flex items-start gap-4 hover:shadow-premium
      `}
    >
      <div className={`p-3 rounded-xl shrink-0 ${currentTheme.iconBg}`}>
        <Icon className="w-6 h-6" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-slate-400 tracking-wide uppercase mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800 leading-none">{value}</h3>
        {trend && (
          <p className="text-[11px] font-semibold text-slate-400 mt-2">
            <span className={trendColors[trendType]}>{trend}</span>
            <span className="font-medium text-slate-400 ml-1">since last term</span>
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default DashboardCard;
