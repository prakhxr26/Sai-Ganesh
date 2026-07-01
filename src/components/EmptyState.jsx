import React from 'react';
import { UserX, RefreshCw } from 'lucide-react';
import Button from './Button';

const EmptyState = ({
  title = "No Students Found",
  description = "Try adjusting your filters or search terms to find what you are looking for.",
  actionText = "Reset Filters",
  onAction,
  icon: Icon = UserX
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white border border-slate-100 rounded-2xl shadow-soft max-w-md mx-auto my-8">
      <div className="p-4 bg-slate-50 rounded-2xl text-slate-400 mb-4 ring-8 ring-slate-50/50">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-base font-bold text-slate-800 leading-snug">{title}</h3>
      <p className="mt-2 text-sm text-slate-400 leading-relaxed max-w-xs">{description}</p>
      {onAction && (
        <div className="mt-6">
          <Button
            variant="secondary"
            size="md"
            icon={RefreshCw}
            onClick={onAction}
          >
            {actionText}
          </Button>
        </div>
      )}
    </div>
  );
};

export default EmptyState;
