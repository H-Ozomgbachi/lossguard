import { create } from 'zustand';
import { AppEvent, Alert, User, StoreMetric, Severity, AlertStatus } from './types';
import { getInitialData, evaluateRules } from './services/mockData';

interface AppState {
  currentUser: User | null;
  events: AppEvent[];
  alerts: Alert[];
  isLoading: boolean;
  selectedStoreId: string;
  
  // Actions
  setStoreId: (id: string) => void;
  addEvent: (event: AppEvent) => void;
  updateAlertStatus: (id: string, status: AlertStatus, note?: string) => void;
  resetDemo: () => void;
  
  // Derived state (getters implemented as hooks usually, but we keep raw data here)
}

const { events: initialEvents, alerts: initialAlerts } = getInitialData();

export const useAppStore = create<AppState>((set, get) => ({
  currentUser: { id: 'ADM01', name: 'System Admin', role: 'ADMIN', storeId: 'ALL', riskScore: 0 },
  events: initialEvents.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
  alerts: initialAlerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
  isLoading: false,
  selectedStoreId: 'ALL',

  setStoreId: (id) => set({ selectedStoreId: id }),

  addEvent: (newEvent) => {
    set((state) => {
      // 1. Add event
      const updatedEvents = [newEvent, ...state.events];
      
      // 2. Check for alerts
      const potentialAlert = evaluateRules(newEvent, updatedEvents);
      let updatedAlerts = state.alerts;
      
      if (potentialAlert) {
        updatedAlerts = [potentialAlert, ...state.alerts];
      }

      // Persist (Mock)
      localStorage.setItem('sentinel_events', JSON.stringify(updatedEvents));
      localStorage.setItem('sentinel_alerts', JSON.stringify(updatedAlerts));

      return {
        events: updatedEvents,
        alerts: updatedAlerts,
      };
    });
  },

  updateAlertStatus: (id, status, note) => {
    set((state) => {
      const updatedAlerts = state.alerts.map(a => 
        a.id === id ? { ...a, status, resolutionNote: note, resolvedBy: state.currentUser?.name } : a
      );
      localStorage.setItem('sentinel_alerts', JSON.stringify(updatedAlerts));
      return { alerts: updatedAlerts };
    });
  },

  resetDemo: () => {
    localStorage.removeItem('sentinel_events');
    localStorage.removeItem('sentinel_alerts');
    window.location.reload();
  }
}));
