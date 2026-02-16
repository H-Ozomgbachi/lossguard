import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, AlertTriangle, FileText, Activity, ShieldCheck, Zap, Menu, Bell, X, LogOut } from 'lucide-react';
import { useAppStore } from '../store';
import { STORES } from '../services/mockData';

const SidebarItem = ({ to, icon: Icon, label, active, onClick }: { to: string; icon: any; label: string; active: boolean, onClick?: () => void }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      active 
        ? 'bg-purple-900 text-white' 
        : 'text-slate-400 hover:text-white hover:bg-purple-900/50'
    }`}
  >
    <Icon size={18} />
    {label}
  </Link>
);

export const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const { alerts, selectedStoreId, setStoreId, currentUser } = useAppStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const newAlertsCount = alerts.filter(a => a.status === 'NEW').length;

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-slate-950 text-white flex flex-col shadow-2xl border-r border-slate-800 transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 text-purple-500 mb-1">
               <ShieldCheck size={24} />
               <span className="text-[10px] font-bold tracking-widest uppercase">Powered by WEMA</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">LossGuard<span className="text-purple-500">.</span></h1>
          </div>
          <button onClick={closeMobileMenu} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 mt-2 px-3">
            Store Monitoring
          </div>
          <SidebarItem to="/" icon={LayoutDashboard} label="Overview" active={location.pathname === '/'} onClick={closeMobileMenu} />
          <div className="relative">
            <SidebarItem to="/alerts" icon={AlertTriangle} label="Risk Alerts" active={location.pathname === '/alerts'} onClick={closeMobileMenu} />
            {newAlertsCount > 0 && (
              <span className="absolute right-2 top-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                {newAlertsCount}
              </span>
            )}
          </div>
          <SidebarItem to="/events" icon={FileText} label="Transaction Ledger" active={location.pathname === '/events'} onClick={closeMobileMenu} />
          
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 mt-6 px-3">
            Loss Control
          </div>
          <SidebarItem to="/controls" icon={Zap} label="Approval Rules" active={location.pathname === '/controls'} onClick={closeMobileMenu} />
          <SidebarItem to="/staff" icon={Activity} label="Staff Integrity" active={location.pathname === '/staff'} onClick={closeMobileMenu} />
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
           <Link to="/simulator" onClick={closeMobileMenu} className="block w-full py-2 px-4 bg-purple-700 hover:bg-purple-600 text-white text-center rounded text-sm font-semibold transition-colors shadow-lg">
              Launch Simulator
           </Link>
        </div>
        
        <div className="p-4 border-t border-slate-800 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-900/50 border border-purple-500/30 flex items-center justify-center text-purple-200 font-bold">
              {currentUser?.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-slate-200 font-medium truncate">{currentUser?.name}</p>
              <p className="opacity-70 truncate">{currentUser?.role}</p>
            </div>
            <button className="text-slate-500 hover:text-white">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-6 shadow-sm z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={toggleMobileMenu} className="text-slate-500 hover:text-slate-800 lg:hidden p-1">
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-md p-1 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-500 px-2 uppercase tracking-wide">Location:</span>
              <select 
                className="bg-transparent text-sm font-semibold text-slate-800 outline-none pr-2 min-w-[140px]"
                value={selectedStoreId}
                onChange={(e) => setStoreId(e.target.value)}
              >
                <option value="ALL">All Branches</option>
                {STORES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            {/* Mobile Store Selector */}
            <div className="md:hidden">
              <select 
                className="bg-slate-100 text-sm font-semibold text-slate-800 outline-none p-2 rounded border border-slate-200 max-w-[150px]"
                value={selectedStoreId}
                onChange={(e) => setStoreId(e.target.value)}
              >
                <option value="ALL">All Branches</option>
                {STORES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
            <div className="hidden lg:flex flex-col items-end mr-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase">System Status</span>
              <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                ACTIVE MONITORING
              </div>
            </div>
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell size={20} />
              {newAlertsCount > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-auto p-4 lg:p-6 relative bg-slate-50/50">
          {children}
        </main>
      </div>
    </div>
  );
};