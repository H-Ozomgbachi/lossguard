import React from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { Card, Badge, Button } from '../components/ui';
import { ChevronRight, Filter } from 'lucide-react';

export const Alerts = () => {
  const { alerts, selectedStoreId } = useAppStore();

  const filteredAlerts = alerts.filter(a => {
    if (selectedStoreId !== 'ALL' && a.storeId !== selectedStoreId) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Alerts Queue</h2>
          <p className="text-slate-500 text-sm mt-1">Review and investigate potential loss events.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" className="flex items-center gap-2">
            <Filter size={16} /> Filters
          </Button>
          <Button>Export CSV</Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Severity</th>
                <th className="px-6 py-4 font-semibold">Rule Triggered</th>
                <th className="px-6 py-4 font-semibold">Staff</th>
                <th className="px-6 py-4 font-semibold">Time</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAlerts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                    No active alerts found for this filter.
                  </td>
                </tr>
              ) : (
                filteredAlerts.map((alert) => (
                  <tr key={alert.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <Badge severity={alert.severity} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{alert.ruleName}</div>
                      <div className="text-xs text-slate-500 truncate max-w-[200px]">{alert.description}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                          {alert.staffName.charAt(0)}
                        </div>
                        <span className="text-slate-700">{alert.staffName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-mono text-xs">
                      {new Date(alert.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <Badge status={alert.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link to={`/alerts/${alert.id}`}>
                        <Button variant="ghost" className="p-2 h-auto">
                          <ChevronRight size={18} />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
