/**
 * useFleetData
 * Central data hook. Tries the real API first; if unreachable it silently
 * falls back to the bundled mock data so the app stays functional during
 * development without a backend.
 *
 * The same mutator signatures are preserved so App.jsx / pages need zero changes.
 */

import { useState, useEffect, useCallback } from 'react';
import {
  vehiclesApi,
  driversApi,
  tripsApi,
  maintenanceApi,
  expensesApi,
  fuelLogsApi,
  notificationsApi,
} from '../services/api';
import {
  MOCK_VEHICLES,
  MOCK_DRIVERS,
  MOCK_TRIPS,
  MOCK_MAINTENANCE_CARDS,
  MOCK_EXPENSES,
  MOCK_FUEL_LOGS,
  NOTIFICATIONS,
} from '../data/mockData';

// ── helpers ───────────────────────────────────────────────────────────────────

/** Try an async API call; on any error return the fallback value instead. */
async function tryApi(apiFn, fallback) {
  try {
    return await apiFn();
  } catch (e) {
    return fallback;
  }
}

// ── hook ──────────────────────────────────────────────────────────────────────

export function useFleetData() {
  const [vehicles,      setVehicles]      = useState([]);
  const [drivers,       setDrivers]       = useState([]);
  const [trips,         setTrips]         = useState([]);
  const [maintenances,  setMaintenances]  = useState([]);
  const [expenses,      setExpenses]      = useState([]);
  const [fuelLogs,      setFuelLogs]      = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading,       setLoading]       = useState(true);

  // ── initial load ────────────────────────────────────────────────────────────
  useEffect(() => {
    async function load() {
      setLoading(true);
      const [v, d, t, m, e, f, n] = await Promise.all([
        tryApi(vehiclesApi.list,      MOCK_VEHICLES),
        tryApi(driversApi.list,       MOCK_DRIVERS),
        tryApi(tripsApi.list,         MOCK_TRIPS),
        tryApi(maintenanceApi.list,   MOCK_MAINTENANCE_CARDS),
        tryApi(expensesApi.list,      MOCK_EXPENSES),
        tryApi(fuelLogsApi.list,      MOCK_FUEL_LOGS),
        tryApi(notificationsApi.list, NOTIFICATIONS),
      ]);
      setVehicles(v);
      setDrivers(d);
      setTrips(t);
      setMaintenances(m);
      setExpenses(e);
      setFuelLogs(f);
      setNotifications(n);
      setLoading(false);
    }
    load();
  }, []);

  // ── notifications (internal helper) ─────────────────────────────────────────
  const pushNotification = useCallback((type, text, severity) => {
    const n = {
      id: `n-${Date.now()}`,
      type,
      text,
      isRead: false,
      time: 'Just now',
      severity,
    };
    setNotifications(prev => [n, ...prev]);
  }, []);

  // ── vehicles ─────────────────────────────────────────────────────────────────
  const onAddVehicle = useCallback(async (newVeh) => {
    const saved = await tryApi(() => vehiclesApi.create(newVeh), newVeh);
    setVehicles(prev => [saved, ...prev]);
  }, []);

  const onUpdateVehicle = useCallback(async (id, patchData) => {
    await tryApi(() => vehiclesApi.update(id, patchData), null);
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, ...patchData } : v));
  }, []);

  // ── drivers ──────────────────────────────────────────────────────────────────
  const onAddDriver = useCallback(async (newDriver) => {
    const saved = await tryApi(() => driversApi.create(newDriver), newDriver);
    setDrivers(prev => [saved, ...prev]);
    pushNotification('Driver Added', `${newDriver.name} has been registered to the roster.`, 'success');
  }, [pushNotification]);

  const onUpdateDriver = useCallback(async (id, patchData) => {
    await tryApi(() => driversApi.update(id, patchData), null);
    setDrivers(prev => prev.map(d => d.id === id ? { ...d, ...patchData } : d));
  }, []);

  // ── trips ─────────────────────────────────────────────────────────────────────
  const onDispatchTrip = useCallback(async (newTrip) => {
    const saved = await tryApi(() => tripsApi.create(newTrip), newTrip);
    setTrips(prev => [saved, ...prev]);
    onUpdateVehicle(newTrip.vehicleId, { status: 'On Trip' });
    onUpdateDriver(newTrip.driverId,   { status: 'On Trip' });
    pushNotification(
      'Trip Dispatched',
      `Trip ${saved.id} dispatched from ${newTrip.source.split(',')[0]} to ${newTrip.destination.split(',')[0]}.`,
      'success'
    );
  }, [onUpdateVehicle, onUpdateDriver, pushNotification]);

  const onSaveDraftTrip = useCallback(async (newTrip) => {
    const saved = await tryApi(() => tripsApi.create(newTrip), newTrip);
    setTrips(prev => [saved, ...prev]);
    pushNotification('Draft Created', `Trip ${saved.id} saved as Draft. No assets reserved.`, 'success');
  }, [pushNotification]);

  const onUpdateTripStatus = useCallback(async (id, nextStatus, comment) => {
    const timeEntry = {
      status: nextStatus,
      time: `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
      comment,
    };
    await tryApi(() => tripsApi.updateStatus(id, { status: nextStatus, comment }), null);

    setTrips(prev => prev.map(t => {
      if (t.id !== id) return t;
      const timeline = [...(t.timeline || []), timeEntry];
      const patch = { status: nextStatus, timeline };
      if (nextStatus === 'Completed') {
        patch.fuelUsed = t.estimatedFuel;
        onUpdateVehicle(t.vehicleId, { status: 'Available' });
        onUpdateDriver(t.driverId,   { status: 'Available' });
        pushNotification('Dispatch Completed', `Trip ${id} delivered. Assets released.`, 'success');
      } else if (nextStatus === 'Cancelled') {
        onUpdateVehicle(t.vehicleId, { status: 'Available' });
        onUpdateDriver(t.driverId,   { status: 'Available' });
        pushNotification('Dispatch Cancelled', `Trip ${id} was cancelled.`, 'danger');
      }
      return { ...t, ...patch };
    }));
  }, [onUpdateVehicle, onUpdateDriver, pushNotification]);

  // ── maintenance ───────────────────────────────────────────────────────────────
  const onScheduleMaintenance = useCallback(async (newMaint) => {
    const saved = await tryApi(() => maintenanceApi.create(newMaint), newMaint);
    setMaintenances(prev => [saved, ...prev]);
    onUpdateVehicle(newMaint.vehicleId, { status: 'Maintenance' });
    pushNotification(
      'Service Scheduled',
      `Maintenance ${saved.id} scheduled for ${newMaint.vehicleName.split(' (')[0]}.`,
      'warning'
    );
  }, [onUpdateVehicle, pushNotification]);

  const onUpdateMaintenance = useCallback(async (id, patchData) => {
    await tryApi(() => maintenanceApi.update(id, patchData), null);
    setMaintenances(prev => prev.map(m => {
      if (m.id !== id) return m;
      const timelineEntry = {
        status: patchData.status,
        date: new Date().toISOString().split('T')[0],
        comment: `Status moved to ${patchData.status}`,
      };
      const timeline = [...(m.timeline || []), timelineEntry];
      if (patchData.status === 'In Progress') {
        onUpdateVehicle(m.vehicleId, { status: 'Maintenance' });
      } else if (patchData.status === 'Completed') {
        onUpdateVehicle(m.vehicleId, { status: 'Available' });
      }
      return { ...m, ...patchData, timeline };
    }));
  }, [onUpdateVehicle]);

  // ── expenses ──────────────────────────────────────────────────────────────────
  const onAddExpense = useCallback(async (newExp) => {
    const saved = await tryApi(() => expensesApi.create(newExp), newExp);
    setExpenses(prev => [saved, ...prev]);
    pushNotification('Transaction Logged', `Expense of $${newExp.amount} logged.`, 'info');
  }, [pushNotification]);

  // ── fuel logs ─────────────────────────────────────────────────────────────────
  const onAddFuelLog = useCallback(async (newLog) => {
    const saved = await tryApi(() => fuelLogsApi.create(newLog), newLog);
    setFuelLogs(prev => [saved, ...prev]);
  }, []);

  // ── notification management ───────────────────────────────────────────────────
  const handleMarkRead = useCallback(async (id) => {
    await tryApi(() => notificationsApi.markRead(id), null);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  }, []);

  const handleMarkAllRead = useCallback(async () => {
    await tryApi(notificationsApi.markAllRead, null);
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  }, []);

  const handleClearAll = useCallback(async () => {
    await tryApi(notificationsApi.clear, null);
    setNotifications([]);
  }, []);

  return {
    // data
    vehicles, drivers, trips, maintenances, expenses, fuelLogs, notifications,
    loading,
    // mutators
    onAddVehicle, onUpdateVehicle,
    onAddDriver, onUpdateDriver,
    onDispatchTrip, onSaveDraftTrip, onUpdateTripStatus,
    onScheduleMaintenance, onUpdateMaintenance,
    onAddExpense, onAddFuelLog,
    handleMarkRead, handleMarkAllRead, handleClearAll,
    // push a custom notification from anywhere
    pushNotification,
  };
}
