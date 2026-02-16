import React from 'react';
import { Card } from '../components/ui';
import { useAppStore } from '../store';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, Cell } from 'recharts';
import { TrendingUp, AlertOctagon, DollarSign, Activity, ShieldCheck } from 'lucide-react';
import { Severity } from '../types';

const KPICard = ({ title, value, sub, icon: Icon, color }: any) => (
  <Card className="p-5 flex items-start justify-between border-t-4 border-t-transparent hover:border-t-purple-600 transition-all shadow-sm hover:shadow-md">
    <div>
      <p className="text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className={`text-xs mt-2 font-medium flex items-center gap-1 ${sub.includes('+') ? 'text-red-600' : 'text-emerald-600'}`}>
        {sub} <span className="text-slate-400 font-normal">vs last week</span>
      </p>
    </div>
    <div className={`p-3 rounded-lg ${color} shadow-inner`}>
      <Icon size={24} className="text-white" />
    </div>
  </Card>
);

export const Dashboard = () => {
  const { alerts, events } = useAppStore();

  const totalRiskScore = alerts.reduce((acc, curr) => acc + curr.score, 0);
  const criticalAlerts = alerts.filter(a => a.severity === Severity.CRITICAL).length;
  
  // Calculate Naira values
  const recentRefundValue = events
    .filter(e => e.type === 'POS_REFUND')
    .reduce((acc, curr) => acc + curr.value, 0);
    
  const savedValue = events
     .filter(e => e.type === 'POS_VOID' || e.type === 'POS_OVERRIDE')
     .reduce((acc, curr) => acc + (curr.value * 0.2), 0) + 125000; // Fake "Saved" stat

  // Mock Chart Data
  const trendData = [
    { name: 'Mon', score: 120 },
    { name: 'Tue', score: 132 },
    { name: 'Wed', score: 101 },
    { name: 'Thu', score: 154 },
    { name: 'Fri', score: 90 },
    { name: 'Sat', score: 230 },
    { name: 'Sun', score: totalRiskScore },
  ];

  const typeData = [
    { name: 'Voids', count: events.filter(e => e.type === 'POS_VOID').length },
    { name: 'Refunds', count: events.filter(e => e.type === 'POS_REFUND').length },
    { name: 'Adjustments', count: events.filter(e => e.type === 'STOCK_ADJUSTMENT').length },
    { name: 'Overrides', count: events.filter(e => e.type === 'POS_OVERRIDE').length },
  ];

  // Helper for Naira
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">Loss Prevention Overview</h2>
           <p className="text-slate-500 text-sm">Monitor internal theft and staff compliance across all branches.</p>
        </div>
        <span className="text-xs font-medium bg-slate-100 px-3 py-1 rounded-full text-slate-600 border border-slate-200">Last updated: Just now</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Revenue Protected (Est.)" 
          value={formatNaira(savedValue)} 
          sub="+5%" 
          icon={ShieldCheck} 
          color="bg-emerald-600" 
        />
        <KPICard 
          title="Critical Incidents" 
          value={criticalAlerts} 
          sub="+2" 
          icon={AlertOctagon} 
          color="bg-red-500" 
        />
        <KPICard 
          title="Attempted Refunds (7d)" 
          value={formatNaira(recentRefundValue)} 
          sub="-15%" 
          icon={DollarSign} 
          color="bg-amber-500" 
        />
        <KPICard 
          title="Aggregate Staff Risk" 
          value={totalRiskScore} 
          sub="+1.1%" 
          icon={Activity} 
          color="bg-purple-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900">Risk Score Trend (7 Days)</h3>
            <select className="text-xs bg-slate-50 border border-slate-200 rounded p-1 outline-none">
              <option>All Branches</option>
              <option>Ikeja HQ</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#0f172a', border: 'none', borderRadius: '8px', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                  itemStyle={{color: '#fff'}}
                  formatter={(value) => [`${value} Risk Points`, 'Score']}
                />
                <Line 
                  type="natural" 
                  dataKey="score" 
                  stroke="#7c3aed" 
                  strokeWidth={3} 
                  dot={{r: 4, fill: '#7c3aed', strokeWidth: 2, stroke: '#fff'}} 
                  activeDot={{r: 6}} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Suspicious Activity by Type</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24}>
                  {
                    typeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.name === 'Refunds' ? '#ef4444' : '#3b82f6'} />
                    ))
                  }
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <Card className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Top Risk Personnel</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                  <tr>
                    <th className="px-4 py-3">Staff Name</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3 text-right">Risk Score</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100 hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-medium text-slate-800">Emeka Nwosu</td>
                    <td className="px-4 py-3 text-slate-500">Cashier</td>
                    <td className="px-4 py-3 text-right">
                       <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold">82 / HIGH</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-medium text-slate-800">Ngozi Okonjo</td>
                    <td className="px-4 py-3 text-slate-500">Cashier</td>
                    <td className="px-4 py-3 text-right">
                       <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-bold">45 / MED</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
         </Card>
      </div>
    </div>
  );
};