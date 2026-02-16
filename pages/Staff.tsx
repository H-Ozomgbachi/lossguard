import React from 'react';
import { Card, Badge, Button } from '../components/ui';
import { useAppStore } from '../store';
import { STAFF } from '../services/mockData';
import { Activity, AlertTriangle, TrendingUp, Search, MoreHorizontal, User } from 'lucide-react';

export const Staff = () => {
  const { alerts } = useAppStore();
  
  // Calculate dynamic metrics
  const avgRiskScore = Math.round(STAFF.reduce((acc, curr) => acc + curr.riskScore, 0) / STAFF.length);
  const highRiskCount = STAFF.filter(s => s.riskScore > 70).length;
  
  const getRiskColor = (score: number) => {
    if (score > 75) return 'text-red-600 bg-red-50 border-red-200';
    if (score > 40) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-emerald-600 bg-emerald-50 border-emerald-200';
  };

  const getRiskLabel = (score: number) => {
    if (score > 75) return 'HIGH';
    if (score > 40) return 'MEDIUM';
    return 'LOW';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Staff Integrity Monitor</h2>
          <p className="text-slate-500 text-sm mt-1">Behavioral analytics and risk scoring for store personnel.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search staff..." 
            className="pl-9 pr-4 py-2 border border-slate-300 rounded-md text-sm w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-4 flex items-center justify-between bg-gradient-to-br from-purple-900 to-slate-900 text-white border-none">
          <div>
            <p className="text-purple-200 text-xs font-bold uppercase tracking-wider">Avg Team Risk</p>
            <h3 className="text-2xl font-bold mt-1">{avgRiskScore}/100</h3>
          </div>
          <div className="bg-white/10 p-2 rounded-full">
            <Activity className="text-purple-300" />
          </div>
        </Card>
        
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">High Risk Watchlist</p>
            <h3 className="text-2xl font-bold mt-1 text-red-600">{highRiskCount} <span className="text-sm font-medium text-slate-400">Staff</span></h3>
          </div>
          <div className="bg-red-50 p-2 rounded-full">
            <AlertTriangle className="text-red-500" />
          </div>
        </Card>
        
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Incidents (30d)</p>
            <h3 className="text-2xl font-bold mt-1 text-slate-900">{alerts.length} <span className="text-sm font-medium text-slate-400">Alerts</span></h3>
          </div>
          <div className="bg-slate-100 p-2 rounded-full">
            <TrendingUp className="text-slate-500" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {STAFF.map((staff) => {
          const staffAlerts = alerts.filter(a => a.staffId === staff.id);
          return (
            <Card key={staff.id} className="overflow-hidden hover:shadow-md transition-shadow group">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-slate-500 font-bold text-lg">
                      {staff.avatarUrl ? <img src={staff.avatarUrl} className="w-full h-full rounded-full" /> : staff.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{staff.name}</h3>
                      <p className="text-xs text-slate-500 font-medium uppercase">{staff.role}</p>
                    </div>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-xs font-bold text-slate-500">RISK SCORE</span>
                    <span className={`text-sm font-bold px-2 py-0.5 rounded ${getRiskColor(staff.riskScore)}`}>
                      {staff.riskScore} - {getRiskLabel(staff.riskScore)}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${staff.riskScore > 70 ? 'bg-red-500' : staff.riskScore > 40 ? 'bg-orange-500' : 'bg-emerald-500'}`} 
                      style={{ width: `${staff.riskScore}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Recent Alerts</p>
                    <p className="font-semibold text-slate-900">{staffAlerts.length}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Location</p>
                    <p className="font-semibold text-slate-900 text-xs truncate">
                      {staff.storeId === 'S001' ? 'Ikeja HQ' : staff.storeId === 'S002' ? 'Lekki' : 'Abuja'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 p-3 flex justify-center border-t border-slate-100">
                <Button variant="ghost" className="w-full text-xs h-8 text-purple-700 hover:bg-purple-100 font-bold">
                  VIEW FULL PROFILE
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};