import React from 'react';

const LoadingSkeleton = ({ type = "table", count = 5 }) => {
  // Skeleton card list
  if (type === "cards") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-5 rounded-2xl bg-white border border-slate-100 shadow-soft animate-pulse flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-200 shrink-0" />
            <div className="flex-1 space-y-3 py-1">
              <div className="h-2 bg-slate-200 rounded w-1/3" />
              <div className="h-5 bg-slate-200 rounded w-2/3" />
              <div className="h-2 bg-slate-200 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Skeleton student grid list (for mobile or card view)
  if (type === "grid") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="p-5 bg-white border border-slate-100 rounded-2xl shadow-soft animate-pulse flex flex-col items-center">
            <div className="w-20 h-20 rounded-2xl bg-slate-200" />
            <div className="mt-4 h-4 bg-slate-200 rounded w-2/3" />
            <div className="mt-2 h-3 bg-slate-200 rounded w-1/2" />
            <div className="mt-3 h-5 bg-slate-200 rounded w-3/4" />
            <div className="mt-6 flex gap-2 w-full">
              <div className="h-8 bg-slate-200 rounded-lg flex-1" />
              <div className="h-8 bg-slate-200 rounded-lg flex-1" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Table rows placeholder
  return (
    <div className="w-full bg-white rounded-2xl border border-slate-100 shadow-soft overflow-hidden animate-pulse">
      <div className="h-14 bg-slate-50 border-b border-slate-100 flex items-center px-6 gap-4">
        <div className="h-3 bg-slate-200 rounded w-12" />
        <div className="h-3 bg-slate-200 rounded w-24" />
        <div className="h-3 bg-slate-200 rounded w-16" />
        <div className="h-3 bg-slate-200 rounded w-20" />
        <div className="h-3 bg-slate-200 rounded w-32" />
      </div>
      <div className="divide-y divide-slate-100">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="h-16 flex items-center px-6 gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-200 shrink-0" />
            <div className="h-3 bg-slate-200 rounded w-28" />
            <div className="h-3 bg-slate-200 rounded w-20" />
            <div className="h-3 bg-slate-200 rounded w-24" />
            <div className="h-3 bg-slate-200 rounded w-12" />
            <div className="h-3 bg-slate-200 rounded w-44" />
            <div className="h-8 bg-slate-200 rounded-lg w-20 ml-auto" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingSkeleton;
