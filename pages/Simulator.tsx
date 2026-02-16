import React, { useState } from 'react';
import { useAppStore } from '../store';
import { createMockEvent } from '../services/mockData';
import { EventType } from '../types';
import { Button, Card } from '../components/ui';
import { Zap, Play, RotateCcw } from 'lucide-react';

export const Simulator = () => {
  const { addEvent, resetDemo } = useAppStore();
  const [feedback, setFeedback] = useState<string | null>(null);

  const triggerEvent = (type: EventType, overrides = {}, description: string) => {
    const evt = createMockEvent(type, overrides);
    addEvent(evt);
    setFeedback(`Simulated: ${description}`);
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Zap className="text-purple-600 fill-purple-100" /> Live Scenario Simulator
          </h2>
          <p className="text-slate-500 mt-2">Generate synthetic loss events to demonstrate LossGuard's detection capabilities.</p>
        </div>
        <Button variant="ghost" onClick={resetDemo} className="text-slate-500 hover:text-red-600">
          <RotateCcw size={16} className="mr-2" /> Reset Demo Data
        </Button>
      </div>

      {feedback && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-md flex items-center shadow-sm animate-bounce">
          <span className="font-bold mr-2">Success:</span> {feedback}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Scenario 1 */}
        <Card className="p-6 border-l-4 border-l-orange-500 hover:shadow-md transition-shadow">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Scenario: "Sweethearting" Refund</h3>
          <p className="text-sm text-slate-600 mb-4">
            Simulates a high-value refund (₦65,000) processed without a valid receipt reference for a premium liquor item.
          </p>
          <Button 
            onClick={() => triggerEvent(
              EventType.POS_REFUND, 
              { value: 65000.00, skuName: 'Hennessy VSOP 70cl', skuId: 'K001' }, 
              'High Value Refund > ₦15k'
            )}
            className="w-full flex justify-center items-center gap-2 bg-slate-900 hover:bg-slate-800"
          >
            <Play size={16} /> Run Simulation
          </Button>
        </Card>

        {/* Scenario 2 */}
        <Card className="p-6 border-l-4 border-l-red-500 hover:shadow-md transition-shadow">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Scenario: Inventory Theft</h3>
          <p className="text-sm text-slate-600 mb-4">
            Simulates an unscheduled "Stock Write-off" on a high-risk SKU (Baby Formula) to cover missing items.
          </p>
          <Button 
            onClick={() => triggerEvent(
              EventType.STOCK_ADJUSTMENT, 
              { value: 18500.00, skuName: 'SMA Gold Formula 400g', skuId: 'K002', quantity: -2 }, 
              'Stock Adjustment on Sensitive Item'
            )}
            className="w-full flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700"
          >
            <Play size={16} /> Run Simulation
          </Button>
        </Card>

        {/* Scenario 3 */}
        <Card className="p-6 border-l-4 border-l-yellow-500 hover:shadow-md transition-shadow">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Scenario: Excessive Voids</h3>
          <p className="text-sm text-slate-600 mb-4">
            Simulates a burst of void transactions in rapid succession by the same cashier, indicating potential manipulation.
          </p>
          <Button 
            onClick={() => {
              triggerEvent(EventType.POS_VOID, {}, 'Void 1/3');
              setTimeout(() => triggerEvent(EventType.POS_VOID, {}, 'Void 2/3'), 200);
              setTimeout(() => triggerEvent(EventType.POS_VOID, {}, 'Void 3/3 (Trigger)'), 400);
            }}
            className="w-full flex justify-center items-center gap-2 bg-yellow-600 hover:bg-yellow-700"
          >
            <Play size={16} /> Run Simulation
          </Button>
        </Card>

        {/* Scenario 4 */}
        <Card className="p-6 border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Scenario: Normal Activity</h3>
          <p className="text-sm text-slate-600 mb-4">
            Simulates a standard low-value transaction (Bread) to show ledger activity without triggering alerts.
          </p>
          <Button 
            onClick={() => triggerEvent(
              EventType.POS_REFUND, 
              { value: 1200.00, skuName: 'Fresh Agege Bread', skuId: 'K005' }, 
              'Low Value Refund (Safe)'
            )}
            variant="secondary"
            className="w-full flex justify-center items-center gap-2"
          >
            <Play size={16} /> Run Simulation
          </Button>
        </Card>
      </div>

      <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 text-center">
        <h4 className="font-semibold text-slate-900 mb-2">How WEMA LossGuard Works</h4>
        <p className="text-sm text-slate-600 max-w-2xl mx-auto">
          Events generated here are processed by the <span className="font-bold text-purple-600">LossGuard Rule Engine</span>. 
          If a transaction violates business rules (e.g. refunds over ₦15,000 without approval), an alert is instantly generated 
          and assigned to a store manager for investigation.
        </p>
      </div>
    </div>
  );
};