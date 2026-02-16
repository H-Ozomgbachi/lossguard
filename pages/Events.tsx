import React, { useState } from 'react';
import { useAppStore } from '../store';
import { Card, Badge } from '../components/ui';
import { Search } from 'lucide-react';

export const Events = () => {
  const { events, selectedStoreId } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = events.filter(e => {
    if (selectedStoreId !== 'ALL' && e.storeId !== selectedStoreId) return false;
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      return (
        e.staffName.toLowerCase().includes(lower) || 
        e.type.toLowerCase().includes(lower) || 
        e.skuName?.toLowerCase().includes(lower)
      );
    }
    return true;
  });

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Event Ledger</h2>
          <p className="text-slate-500 text-sm mt-1">Immutable log of sensitive operations (Refunds, Voids, Adjustments).</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search staff, item or ID..." 
            className="pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 w-full sm:w-64 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Card className="overflow-hidden border border-slate-200 shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 whitespace-nowrap">Timestamp</th>
                <th className="px-6 py-3 whitespace-nowrap">Event Type</th>
                <th className="px-6 py-3 whitespace-nowrap">Ref ID</th>
                <th className="px-6 py-3 whitespace-nowrap">Staff Member</th>
                <th className="px-6 py-3 whitespace-nowrap">Product / SKU</th>
                <th className="px-6 py-3 whitespace-nowrap text-right">Value (₦)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEvents.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3 text-slate-500 whitespace-nowrap font-mono text-xs">
                    {new Date(evt.timestamp).toLocaleString()}
                  </td>
                  <td className="px-6 py-3">
                    <span className={`font-bold text-xs px-2 py-1 rounded border ${
                      evt.type.includes('REFUND') ? 'bg-red-50 text-red-700 border-red-100' : 
                      evt.type.includes('VOID') ? 'bg-orange-50 text-orange-700 border-orange-100' : 
                      'bg-slate-50 text-slate-700 border-slate-200'
                    }`}>
                      {evt.type.replace('POS_', '')}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-slate-400 text-xs font-mono">
                    {evt.referenceId}
                  </td>
                  <td className="px-6 py-3 text-slate-700 font-medium">
                    {evt.staffName}
                  </td>
                  <td className="px-6 py-3 text-slate-600 max-w-[200px] truncate" title={evt.skuName}>
                    {evt.skuName || '-'}
                  </td>
                  <td className="px-6 py-3 text-right font-bold text-slate-900">
                    {formatNaira(evt.value)}
                  </td>
                </tr>
              ))}
              {filteredEvents.length === 0 && (
                <tr>
                   <td colSpan={6} className="text-center py-12 text-slate-400">No events found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};