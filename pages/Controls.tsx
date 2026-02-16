import React, { useState } from 'react';
import { Card, Button, Badge } from '../components/ui';
import { Settings, Shield, Lock, AlertTriangle, Save, Check, Plus } from 'lucide-react';

export const Controls = () => {
  const [activeTab, setActiveTab] = useState<'thresholds' | 'permissions' | 'reasons'>('thresholds');

  const [thresholds, setThresholds] = useState({
    maxRefundNoAuth: 15000,
    maxVoidNoAuth: 5000,
    maxDiscountPercent: 10,
    highRiskSkuAlert: true,
  });

  const [permissions, setPermissions] = useState([
    { action: 'Process Refund', cashier: false, supervisor: true, manager: true },
    { action: 'Void Transaction', cashier: true, supervisor: true, manager: true },
    { action: 'Price Override', cashier: false, supervisor: true, manager: true },
    { action: 'Stock Adjustment', cashier: false, supervisor: false, manager: true },
    { action: 'View Reports', cashier: false, supervisor: true, manager: true },
  ]);

  const togglePermission = (index: number, role: 'cashier' | 'supervisor' | 'manager') => {
    const newPerms = [...permissions];
    newPerms[index][role] = !newPerms[index][role];
    setPermissions(newPerms);
  };

  const formatNaira = (val: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Guardrails & Controls</h2>
          <p className="text-slate-500 text-sm mt-1">Configure automated risk limits and staff permission matrices.</p>
        </div>
        <Button className="flex items-center gap-2 bg-purple-700 hover:bg-purple-800">
          <Save size={16} /> Save Configuration
        </Button>
      </div>

      <div className="flex overflow-x-auto border-b border-slate-200 gap-6 pb-px">
        {[
          { id: 'thresholds', label: 'Risk Thresholds', icon: Shield },
          { id: 'permissions', label: 'Role Permissions', icon: Lock },
          { id: 'reasons', label: 'Reason Codes', icon: AlertTriangle },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 pb-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap px-1 ${
              activeTab === tab.id
                ? 'border-purple-600 text-purple-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'thresholds' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Settings className="text-slate-400" size={20} />
              Automated Approval Limits
            </h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Max Refund (No Supervisor)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-slate-400 font-bold">₦</span>
                    <input 
                      type="number" 
                      value={thresholds.maxRefundNoAuth}
                      onChange={(e) => setThresholds({...thresholds, maxRefundNoAuth: Number(e.target.value)})}
                      className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none font-medium"
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Transactions above this require supervisor PIN.</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Max Void Value</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-slate-400 font-bold">₦</span>
                    <input 
                      type="number" 
                      value={thresholds.maxVoidNoAuth}
                      onChange={(e) => setThresholds({...thresholds, maxVoidNoAuth: Number(e.target.value)})}
                      className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Max Discount (%)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={thresholds.maxDiscountPercent}
                      onChange={(e) => setThresholds({...thresholds, maxDiscountPercent: Number(e.target.value)})}
                      className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none font-medium"
                    />
                    <span className="absolute right-3 top-2.5 text-slate-400 font-bold">%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-slate-50 p-4 rounded border border-slate-200">
                  <div>
                    <label className="block text-sm font-bold text-slate-900">High Risk SKU Monitoring</label>
                    <p className="text-xs text-slate-500">Flag all adjustments on Liquor & Baby Formula</p>
                  </div>
                  <button 
                    onClick={() => setThresholds({...thresholds, highRiskSkuAlert: !thresholds.highRiskSkuAlert})}
                    className={`w-12 h-6 rounded-full transition-colors relative ${thresholds.highRiskSkuAlert ? 'bg-purple-600' : 'bg-slate-300'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${thresholds.highRiskSkuAlert ? 'left-7' : 'left-1'}`}></div>
                  </button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-purple-50 border-purple-100">
            <h3 className="text-sm font-bold text-purple-900 uppercase tracking-wide mb-4">Current Policy Impact</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">Auto-Approve Rate</span>
                <span className="font-bold text-slate-900">82%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">Supervisor Calls/Day</span>
                <span className="font-bold text-slate-900">~14</span>
              </div>
              <div className="h-px bg-purple-200 my-2"></div>
              <p className="text-xs text-purple-800 leading-relaxed">
                Setting the refund limit to <strong>{formatNaira(thresholds.maxRefundNoAuth)}</strong> captures approx. 15% of daily refund volume for manual review.
              </p>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'permissions' && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-bold">Action</th>
                  <th className="px-6 py-4 text-center font-bold">Cashier</th>
                  <th className="px-6 py-4 text-center font-bold">Supervisor</th>
                  <th className="px-6 py-4 text-center font-bold">Manager</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {permissions.map((perm, idx) => (
                  <tr key={perm.action} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{perm.action}</td>
                    {(['cashier', 'supervisor', 'manager'] as const).map((role) => (
                      <td key={role} className="px-6 py-4 text-center">
                        <button 
                          onClick={() => togglePermission(idx, role)}
                          className={`w-5 h-5 rounded border flex items-center justify-center mx-auto transition-colors ${
                            perm[role] 
                              ? 'bg-purple-600 border-purple-600 text-white' 
                              : 'bg-white border-slate-300 text-transparent hover:border-purple-400'
                          }`}
                        >
                          <Check size={14} strokeWidth={4} />
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {activeTab === 'reasons' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-0 overflow-hidden">
             <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Refund Reason Codes</h3>
                <Button variant="ghost" className="text-purple-600 hover:bg-purple-50 h-8 px-2 text-xs">
                  <Plus size={14} className="mr-1"/> Add Code
                </Button>
             </div>
             <div className="divide-y divide-slate-100">
                {['Defective / Damaged', 'Customer Changed Mind', 'Expired Product', 'Pricing Error'].map((reason) => (
                  <div key={reason} className="px-6 py-3 flex justify-between items-center group hover:bg-slate-50">
                    <span className="text-sm text-slate-700">{reason}</span>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-xs text-slate-400 hover:text-purple-600">Edit</button>
                      <button className="text-xs text-slate-400 hover:text-red-600">Delete</button>
                    </div>
                  </div>
                ))}
             </div>
          </Card>

          <Card className="p-0 overflow-hidden">
             <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Void Reason Codes</h3>
                <Button variant="ghost" className="text-purple-600 hover:bg-purple-50 h-8 px-2 text-xs">
                  <Plus size={14} className="mr-1"/> Add Code
                </Button>
             </div>
             <div className="divide-y divide-slate-100">
                {['Accidental Scan', 'Customer Insufficient Funds', 'Wrong Item Scanned'].map((reason) => (
                  <div key={reason} className="px-6 py-3 flex justify-between items-center group hover:bg-slate-50">
                    <span className="text-sm text-slate-700">{reason}</span>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-xs text-slate-400 hover:text-purple-600">Edit</button>
                      <button className="text-xs text-slate-400 hover:text-red-600">Delete</button>
                    </div>
                  </div>
                ))}
             </div>
          </Card>
        </div>
      )}
    </div>
  );
};