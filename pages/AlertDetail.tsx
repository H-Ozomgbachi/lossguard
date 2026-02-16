import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { Card, Badge, Button } from '../components/ui';
import { ArrowLeft, Clock, Video, CheckCircle, UserPlus, PlayCircle, FileText, Ban } from 'lucide-react';
import { AlertStatus } from '../types';

export const AlertDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { alerts, updateAlertStatus, events } = useAppStore();
  const [activeTab, setActiveTab] = useState<'summary' | 'timeline' | 'evidence'>('summary');

  const alert = alerts.find(a => a.id === id);

  if (!alert) {
    return <div className="p-10 text-center">Alert not found</div>;
  }

  // Find related events for timeline
  const relatedEvents = events.filter(e => alert.eventIds.includes(e.id)).sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  const handleResolve = () => {
    updateAlertStatus(alert.id, AlertStatus.RESOLVED, 'Resolved manually via LossGuard dashboard.');
  };

  const handleInvestigate = () => {
    updateAlertStatus(alert.id, AlertStatus.INVESTIGATING);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Button variant="ghost" className="pl-0 gap-2 flex items-center text-slate-500 hover:text-slate-900" onClick={() => navigate('/alerts')}>
        <ArrowLeft size={18} /> Back to Queue
      </Button>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-slate-900">{alert.ruleName}</h1>
            <Badge severity={alert.severity} />
            <Badge status={alert.status} />
          </div>
          <p className="text-slate-500 flex items-center gap-2">
             ID: <span className="font-mono text-xs bg-slate-100 px-1 rounded">{alert.id}</span> • 
             Detected {new Date(alert.timestamp).toLocaleString()}
          </p>
        </div>
        <div className="flex gap-3">
          {alert.status === AlertStatus.NEW && (
            <Button onClick={handleInvestigate} className="bg-purple-600 hover:bg-purple-700 shadow-sm">
               Start Investigation
            </Button>
          )}
          {alert.status !== AlertStatus.RESOLVED && (
            <Button onClick={handleResolve} className="bg-emerald-600 hover:bg-emerald-700 shadow-sm">
               Mark Resolved
            </Button>
          )}
           <Button variant="secondary" className="border-red-200 text-red-700 hover:bg-red-50">
             <Ban size={16} className="mr-2"/> Suspend Staff
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="border-b border-slate-200">
            <nav className="flex gap-6">
              {['summary', 'timeline', 'evidence'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`pb-4 text-sm font-bold capitalize border-b-2 transition-colors ${
                    activeTab === tab 
                      ? 'border-purple-600 text-purple-600' 
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="min-h-[400px]">
            {activeTab === 'summary' && (
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Incident Narrative</h3>
                  <p className="text-slate-700 leading-relaxed bg-slate-50 p-4 rounded border border-slate-100">
                    {alert.description}
                  </p>
                  
                  <div className="mt-6">
                    <h4 className="text-sm font-bold text-slate-900 mb-3">Detection Logic & Risk Factors</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="p-4 rounded-lg border border-red-100 bg-red-50/50">
                          <p className="text-xs font-bold text-red-800 uppercase mb-1">Threshold Violation</p>
                          <p className="text-sm text-slate-700">Transaction value exceeded the ₦15,000 auto-approval limit set for {alert.storeId === 'S001' ? 'Ikeja HQ' : 'this branch'}.</p>
                       </div>
                       <div className="p-4 rounded-lg border border-orange-100 bg-orange-50/50">
                          <p className="text-xs font-bold text-orange-800 uppercase mb-1">Staff Profile</p>
                          <p className="text-sm text-slate-700">Staff member {alert.staffName} is currently flagged as High Risk (Score: {alert.score}).</p>
                       </div>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'timeline' && (
              <Card className="p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Transaction Sequence</h3>
                <div className="relative border-l-2 border-slate-200 ml-3 space-y-8">
                  {relatedEvents.map((evt) => (
                    <div key={evt.id} className="relative pl-8">
                      <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-purple-600 shadow-sm"></div>
                      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:border-purple-200 transition-colors">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-bold text-slate-800 text-sm flex items-center gap-2">
                             {evt.type}
                             {evt.type.includes('REFUND') && <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded">High Risk</span>}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">{new Date(evt.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <div className="flex justify-between items-end mt-2">
                          <div className="text-sm text-slate-600">
                            {evt.skuName && <div className="font-medium text-slate-900">{evt.skuName}</div>}
                            <div className="text-xs mt-0.5 text-slate-400">Ref: {evt.referenceId}</div>
                          </div>
                          <div className="font-bold text-slate-900">{formatNaira(evt.value)}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === 'evidence' && (
              <div className="space-y-6">
                <Card className="p-0 overflow-hidden bg-slate-950 relative aspect-video flex items-center justify-center group cursor-pointer shadow-lg">
                  {/* Mock Video Player */}
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1580974852861-c005d45083eb?q=80&w=2670&auto=format&fit=crop')] bg-cover opacity-30"></div>
                  <div className="relative z-10 text-center">
                    <PlayCircle size={64} className="text-white mx-auto mb-2 opacity-80 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                    <p className="text-white font-bold tracking-wide">Play POS Camera Feed</p>
                    <p className="text-slate-300 text-sm font-mono mt-1">Cam_04 • 14:32:10 - 14:34:00</p>
                  </div>
                  <div className="absolute top-4 left-4 bg-black/50 text-white text-[10px] font-mono px-2 py-1 rounded backdrop-blur-sm border border-white/10">
                    LossGuard Vision AI
                  </div>
                  <div className="absolute bottom-4 right-4 bg-red-600 text-white text-xs px-2 py-1 rounded font-bold animate-pulse shadow-red-900/50 shadow-lg">
                    REC
                  </div>
                </Card>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 flex items-center gap-3 cursor-pointer hover:bg-slate-50 border-slate-200">
                     <div className="bg-purple-100 p-2 rounded text-purple-600"><FileText size={20} /></div>
                     <div>
                       <p className="text-sm font-bold text-slate-900">Receipt_#9923.pdf</p>
                       <p className="text-[10px] text-slate-500 uppercase tracking-wide">POS Transaction Log</p>
                     </div>
                  </Card>
                  <Card className="p-4 flex items-center gap-3 cursor-pointer hover:bg-slate-50 border-slate-200">
                     <div className="bg-blue-100 p-2 rounded text-blue-600"><FileText size={20} /></div>
                     <div>
                       <p className="text-sm font-bold text-slate-900">Stock_Adj_Log.csv</p>
                       <p className="text-[10px] text-slate-500 uppercase tracking-wide">Inventory System</p>
                     </div>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <Card className="p-5 border-t-4 border-t-purple-600">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Staff Profile</h4>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-lg text-slate-600 border border-slate-300">
                {alert.staffName.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-slate-900">{alert.staffName}</p>
                <p className="text-xs text-slate-500 uppercase font-medium tracking-wide">Cashier • {alert.storeId === 'S001' ? 'Ikeja HQ' : 'Branch ' + alert.storeId}</p>
              </div>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-4">
               <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase">Trust Score</span>
                <span className="text-sm font-bold text-red-600">{100 - alert.score}/100</span>
               </div>
               <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-emerald-500 to-red-500 h-2 rounded-full" style={{ width: '100%' }}>
                   <div className="h-full bg-slate-800 w-0.5 float-right" style={{ marginRight: `${100 - alert.score}%` }}></div>
                </div>
               </div>
               <p className="text-xs text-center mt-1 text-slate-400">Risk Level: High</p>
            </div>

            <div className="space-y-2 text-sm">
               <div className="flex justify-between py-2 border-b border-slate-100">
                 <span className="text-slate-500">Shift Pattern</span>
                 <span className="font-medium text-slate-900">Morning (08:00 - 16:00)</span>
               </div>
               <div className="flex justify-between py-2 border-b border-slate-100">
                 <span className="text-slate-500">Terminal ID</span>
                 <span className="font-medium text-slate-900">POS-03</span>
               </div>
            </div>
          </Card>

          <Card className="p-5">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Recommended Actions</h4>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded bg-slate-50 hover:bg-slate-100 border border-slate-200 text-sm flex items-start gap-3 transition-colors group">
                <Video size={18} className="text-purple-600 mt-0.5 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-bold text-slate-900">Review CCTV Footage</p>
                  <p className="text-xs text-slate-500 mt-0.5">Verify if customer was present during refund.</p>
                </div>
              </button>
              <button className="w-full text-left p-3 rounded bg-slate-50 hover:bg-slate-100 border border-slate-200 text-sm flex items-start gap-3 transition-colors group">
                <UserPlus size={18} className="text-purple-600 mt-0.5 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-bold text-slate-900">Interview Staff</p>
                  <p className="text-xs text-slate-500 mt-0.5">Request explanation for variance.</p>
                </div>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};