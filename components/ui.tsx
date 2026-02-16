import React from 'react';
import { Severity, AlertStatus } from '../types';

export const Card: React.FC<{ children?: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg border border-slate-200 shadow-sm ${className}`}>
    {children}
  </div>
);

export const Badge = ({ severity, status }: { severity?: Severity; status?: AlertStatus }) => {
  if (severity) {
    const colors = {
      [Severity.CRITICAL]: 'bg-red-100 text-red-800 border-red-200',
      [Severity.HIGH]: 'bg-orange-100 text-orange-800 border-orange-200',
      [Severity.MEDIUM]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      [Severity.LOW]: 'bg-blue-100 text-blue-800 border-blue-200',
    };
    return (
      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${colors[severity]} uppercase tracking-wider`}>
        {severity}
      </span>
    );
  }
  if (status) {
    const colors = {
      [AlertStatus.NEW]: 'bg-purple-100 text-purple-800 border-purple-200',
      [AlertStatus.INVESTIGATING]: 'bg-blue-100 text-blue-800 border-blue-200',
      [AlertStatus.RESOLVED]: 'bg-green-100 text-green-800 border-green-200',
      [AlertStatus.ESCALATED]: 'bg-slate-100 text-slate-800 border-slate-200',
    };
    return (
      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${colors[status]} uppercase tracking-wider`}>
        {status}
      </span>
    );
  }
  return null;
};

export const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  disabled = false
}: { 
  children?: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; 
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) => {
  const baseStyle = "px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500",
    secondary: "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 focus:ring-indigo-500",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100",
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`} disabled={disabled}>
      {children}
    </button>
  );
};