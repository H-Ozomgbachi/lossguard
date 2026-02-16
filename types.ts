export enum Severity {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
}

export enum EventType {
  POS_VOID = 'POS_VOID',
  POS_REFUND = 'POS_REFUND',
  POS_OVERRIDE = 'POS_OVERRIDE',
  STOCK_ADJUSTMENT = 'STOCK_ADJUSTMENT',
  WASTE_WRITE_OFF = 'WASTE_WRITE_OFF',
  GRN_VARIANCE = 'GRN_VARIANCE',
  TRANSFER_OUT = 'TRANSFER_OUT',
  LOGIN = 'LOGIN',
  SYSTEM_ALERT = 'SYSTEM_ALERT',
}

export enum AlertStatus {
  NEW = 'NEW',
  INVESTIGATING = 'INVESTIGATING',
  RESOLVED = 'RESOLVED',
  ESCALATED = 'ESCALATED',
}

export interface User {
  id: string;
  name: string;
  role: 'ADMIN' | 'MANAGER' | 'SUPERVISOR' | 'CASHIER';
  storeId: string;
  avatarUrl?: string;
  riskScore: number;
}

export interface SKU {
  id: string;
  name: string;
  category: string;
  price: number;
  isHighRisk: boolean;
}

export interface AppEvent {
  id: string;
  type: EventType;
  referenceId: string; // e.g., txn ID
  staffId: string;
  staffName: string;
  storeId: string;
  terminalId?: string;
  skuId?: string;
  skuName?: string;
  quantity?: number;
  value: number;
  reasonCode?: string;
  timestamp: string; // ISO string
  metadata?: Record<string, any>;
}

export interface AlertRule {
  id: string;
  name: string;
  description: string;
  severity: Severity;
  condition: (event: AppEvent, history: AppEvent[]) => boolean;
}

export interface Alert {
  id: string;
  ruleName: string;
  severity: Severity;
  status: AlertStatus;
  score: number;
  timestamp: string;
  storeId: string;
  staffId: string;
  staffName: string;
  eventIds: string[];
  description: string;
  resolutionNote?: string;
  resolvedBy?: string;
}

export interface StoreMetric {
  date: string;
  riskScore: number;
  alertCount: number;
}
