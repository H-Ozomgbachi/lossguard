import { AppEvent, Alert, User, SKU, EventType, Severity, AlertStatus } from '../types';

// --- Constants & Seed Data (Nigerian Context) ---

export const STORES = [
  { id: 'S001', name: 'Ikeja City Mall (HQ)' },
  { id: 'S002', name: 'Lekki Phase 1' },
  { id: 'S003', name: 'Wuse II, Abuja' },
];

export const STAFF: User[] = [
  { id: 'U001', name: 'Chioma Adebayo', role: 'MANAGER', storeId: 'S001', riskScore: 12 },
  { id: 'U002', name: 'Tunde Bakare', role: 'SUPERVISOR', storeId: 'S001', riskScore: 5 },
  { id: 'U003', name: 'Ngozi Okonjo', role: 'CASHIER', storeId: 'S001', riskScore: 45 },
  { id: 'U004', name: 'Yusuf Ibrahim', role: 'CASHIER', storeId: 'S001', riskScore: 10 },
  { id: 'U005', name: 'Emeka Nwosu', role: 'CASHIER', storeId: 'S001', riskScore: 82 }, // High risk
  { id: 'U006', name: 'Funke Akindele', role: 'MANAGER', storeId: 'S002', riskScore: 8 },
];

// Realistic Supermarket SKUs in Nigeria
export const SKUS: SKU[] = [
  { id: 'K001', name: 'Hennessy VSOP 70cl', category: 'Liquor', price: 65000.00, isHighRisk: true },
  { id: 'K002', name: 'SMA Gold Formula 400g', category: 'Baby', price: 18500.00, isHighRisk: true },
  { id: 'K003', name: 'Golden Penny Pasta', category: 'Groceries', price: 950.00, isHighRisk: false },
  { id: 'K004', name: 'Nivea Body Lotion', category: 'Personal Care', price: 4500.00, isHighRisk: true },
  { id: 'K005', name: 'Fresh Agege Bread', category: 'Bakery', price: 1200.00, isHighRisk: false },
  { id: 'K006', name: 'Frozen Turkey Wings (Kg)', category: 'Frozen', price: 8500.00, isHighRisk: true },
  { id: 'K007', name: 'Hollandia Yoghurt 1L', category: 'Dairy', price: 3200.00, isHighRisk: false },
  { id: 'K008', name: '5kg Mama Gold Rice', category: 'Groceries', price: 14500.00, isHighRisk: true },
];

// --- Generators ---

const generateId = (prefix: string) => `${prefix}-${Math.random().toString(36).substr(2, 9)}`;

export const createMockEvent = (
  type: EventType, 
  overrides: Partial<AppEvent> = {}
): AppEvent => {
  const staff = STAFF[Math.floor(Math.random() * STAFF.length)];
  const sku = SKUS[Math.floor(Math.random() * SKUS.length)];
  
  return {
    id: generateId('EVT'),
    type,
    referenceId: generateId('TXN'),
    staffId: staff.id,
    staffName: staff.name,
    storeId: staff.storeId,
    terminalId: `POS-${Math.floor(Math.random() * 5) + 1}`,
    skuId: sku.id,
    skuName: sku.name,
    quantity: 1,
    value: sku.price,
    timestamp: new Date().toISOString(),
    ...overrides,
  };
};

// --- Rule Engine (Frontend Simulation) ---

export const evaluateRules = (newEvent: AppEvent, history: AppEvent[]): Alert | null => {
  // 1. Rule: High Value Refund without Receipt (> NGN 15,000)
  if (newEvent.type === EventType.POS_REFUND && newEvent.value > 15000) {
    return {
      id: generateId('ALT'),
      ruleName: 'High Value Refund (> ₦15k)',
      severity: Severity.HIGH,
      status: AlertStatus.NEW,
      score: 75,
      timestamp: new Date().toISOString(),
      storeId: newEvent.storeId,
      staffId: newEvent.staffId,
      staffName: newEvent.staffName,
      eventIds: [newEvent.id],
      description: `A refund of ₦${newEvent.value.toLocaleString()} was processed for ${newEvent.skuName} without Supervisor PIN. This exceeds the ₦15,000 auto-approval threshold.`,
    };
  }

  // 2. Rule: Repeated Voids (Velocity check)
  if (newEvent.type === EventType.POS_VOID) {
    const recentVoids = history.filter(
      e => e.staffId === newEvent.staffId && 
      e.type === EventType.POS_VOID &&
      new Date(e.timestamp).getTime() > new Date().getTime() - (15 * 60 * 1000) // Last 15 mins
    );

    if (recentVoids.length >= 2) { // Trigger on the 3rd void
       return {
        id: generateId('ALT'),
        ruleName: 'Excessive Voids (Pattern)',
        severity: Severity.MEDIUM,
        status: AlertStatus.NEW,
        score: 60,
        timestamp: new Date().toISOString(),
        storeId: newEvent.storeId,
        staffId: newEvent.staffId,
        staffName: newEvent.staffName,
        eventIds: [...recentVoids.map(e => e.id), newEvent.id],
        description: `Cashier ${newEvent.staffName} performed ${recentVoids.length + 1} voids within 15 minutes. Potential "Sweethearting" detected.`,
      };
    }
  }

  // 3. Rule: Stock Adjustment on High Risk SKU
  if (newEvent.type === EventType.STOCK_ADJUSTMENT) {
    const sku = SKUS.find(s => s.id === newEvent.skuId);
    if (sku?.isHighRisk) {
      return {
        id: generateId('ALT'),
        ruleName: 'Sensitive Inventory Adjustment',
        severity: Severity.CRITICAL,
        status: AlertStatus.NEW,
        score: 90,
        timestamp: new Date().toISOString(),
        storeId: newEvent.storeId,
        staffId: newEvent.staffId,
        staffName: newEvent.staffName,
        eventIds: [newEvent.id],
        description: `Unapproved manual stock write-off on high-value item: ${sku.name}. Loss Impact: ₦${newEvent.value.toLocaleString()}.`,
      };
    }
  }

  return null;
};

// --- Initial State Seeder ---

export const getInitialData = () => {
  // Check local storage
  const cachedEvents = localStorage.getItem('sentinel_events');
  const cachedAlerts = localStorage.getItem('sentinel_alerts');

  if (cachedEvents && cachedAlerts) {
    return {
      events: JSON.parse(cachedEvents) as AppEvent[],
      alerts: JSON.parse(cachedAlerts) as Alert[],
    };
  }

  // Generate Seed Data
  const events: AppEvent[] = [];
  const alerts: Alert[] = [];

  // Generate 50 random historical events
  for (let i = 0; i < 50; i++) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 7)); // Last 7 days
    date.setHours(Math.floor(Math.random() * 12) + 8); // 8am - 8pm

    const evt = createMockEvent(
      [EventType.POS_VOID, EventType.POS_REFUND, EventType.POS_OVERRIDE, EventType.STOCK_ADJUSTMENT][Math.floor(Math.random() * 4)],
      { timestamp: date.toISOString() }
    );
    events.push(evt);
  }

  // Generate a few seed alerts
  events.slice(0, 5).forEach(evt => {
    alerts.push({
      id: generateId('ALT'),
      ruleName: 'Daily Reconciliation Flag',
      severity: Severity.LOW,
      status: AlertStatus.RESOLVED,
      score: 30,
      timestamp: evt.timestamp,
      storeId: evt.storeId,
      staffId: evt.staffId,
      staffName: evt.staffName,
      eventIds: [evt.id],
      description: 'Routine variance check flagged by nightly audit process.',
    });
  });

  return { events, alerts };
};