<<<<<<< HEAD
import React, { useState } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Vehicles from "./pages/Vehicles";
import Drivers from "./pages/Drivers";
import Trips from "./pages/Trips";
import Maintenance from "./pages/Maintenance";
import Expenses from "./pages/Expenses";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import { Drawer } from "./components/ui/OverlaysAndTabs";
import { Badge, Button, Card } from "./components/ui/BaseComponents";
import {
  MOCK_VEHICLES,
  MOCK_DRIVERS,
  MOCK_TRIPS,
  MOCK_MAINTENANCE_CARDS,
  MOCK_EXPENSES,
  NOTIFICATIONS,
} from "./data/mockData";
import { X, Check, CheckCheck, Trash2, Bell, CheckCircle } from "lucide-react";
=======
import React, { useState, Component } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import Drivers from './pages/Drivers';
import Trips from './pages/Trips';
import Maintenance from './pages/Maintenance';
import Expenses from './pages/Expenses';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import { Button, Card } from './components/ui/BaseComponents';
import { useFleetData } from './hooks/useFleetData';
import { X, Check, CheckCheck, Trash2, Bell, CheckCircle, Loader2, AlertTriangle } from 'lucide-react';
>>>>>>> 02c6a7ac7346820ed663f50ff6619d8f98478113

// ── Error Boundary — shows a readable error instead of blank white page ───────
class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-8">
          <div className="max-w-lg w-full bg-white dark:bg-slate-900 rounded-2xl border border-red-200 dark:border-red-900/40 p-8 space-y-4">
            <div className="flex items-center gap-3 text-danger">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h2 className="font-bold text-lg">Something went wrong</h2>
            </div>
            <p className="text-sm text-slate-500 font-mono bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-200 dark:border-slate-800 break-all">
              {this.state.error?.message || String(this.state.error)}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Main shell ────────────────────────────────────────────────────────────────
function ApplicationShell() {
  const { user } = useAuth();
<<<<<<< HEAD
  const { theme } = useTheme(); // Add this near the top of ApplicationShell()
  // Core State
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
=======

  const [activePage,         setActivePage]         = useState('dashboard');
  const [sidebarOpen,        setSidebarOpen]        = useState(true);
>>>>>>> 02c6a7ac7346820ed663f50ff6619d8f98478113
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const {
    vehicles, drivers, trips, maintenances, expenses, fuelLogs, notifications,
    loading,
    onAddVehicle, onUpdateVehicle,
    onAddDriver,  onUpdateDriver,
    onDispatchTrip, onSaveDraftTrip, onUpdateTripStatus,
    onScheduleMaintenance, onUpdateMaintenance,
    onAddExpense,
    handleMarkRead, handleMarkAllRead, handleClearAll,
  } = useFleetData();

  if (!user) return <Login />;

<<<<<<< HEAD
  // ---------------- ACTIONS / MUTATORS ----------------

  // Vehicles
  const onAddVehicle = (newVeh) => {
    setVehicles((prev) => [newVeh, ...prev]);
  };
  const onUpdateVehicle = (id, patch) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...patch } : v)),
    );
  };

  // Drivers
  const onUpdateDriver = (id, patch) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    );
  };

  // Trips & Wizard (includes auto-updating vehicle and driver statuses)
  const onDispatchTrip = (newTrip) => {
    setTrips((prev) => [newTrip, ...prev]);
    // Set Vehicle status to "On Trip"
    onUpdateVehicle(newTrip.vehicleId, { status: "On Trip" });
    // Set Driver status to "On Trip"
    onUpdateDriver(newTrip.driverId, { status: "On Trip" });

    // Trigger notification
    triggerSystemNotification(
      "Trip Dispatched",
      `Trip ${newTrip.id} dispatched from ${newTrip.source.split(",")[0]} to ${newTrip.destination.split(",")[0]}. Operating asset: ${newTrip.vehicleName.split(" (")[0]}.`,
      "success",
    );
  };

  const onSaveDraftTrip = (newTrip) => {
    setTrips((prev) => [newTrip, ...prev]);
    triggerSystemNotification(
      "Draft Created",
      `Trip ${newTrip.id} created as Draft route. No assets reserved.`,
      "success",
    );
  };

  const onUpdateTripStatus = (id, nextStatus, comment) => {
    setTrips((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const updatedTimeline = [
            ...t.timeline,
            {
              status: nextStatus,
              time:
                new Date().toLocaleDateString() +
                " " +
                new Date().toLocaleTimeString(),
              comment: comment,
            },
          ];

          const patch = { status: nextStatus, timeline: updatedTimeline };

          // If finished, calculate fuel used and transition statuses back to available
          if (nextStatus === "Completed") {
            patch.fuelUsed = t.estimatedFuel; // simplified
            onUpdateVehicle(t.vehicleId, { status: "Available" });
            onUpdateDriver(t.driverId, { status: "Available" });

            triggerSystemNotification(
              "Dispatch Completed",
              `Trip ${id} reached destination successfully. Driver and truck assets released.`,
              "success",
            );
          } else if (nextStatus === "Cancelled") {
            onUpdateVehicle(t.vehicleId, { status: "Available" });
            onUpdateDriver(t.driverId, { status: "Available" });

            triggerSystemNotification(
              "Dispatch Cancelled",
              `Trip ${id} was cancelled by scheduling board.`,
              "danger",
            );
          }

          return { ...t, ...patch };
        }
        return t;
      }),
    );
  };

  // Maintenance
  const onUpdateMaintenance = (id, patch) => {
    setMaintenances((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          const nextTimeline = [
            ...m.timeline,
            {
              status: patch.status,
              date: new Date().toISOString().split("T")[0],
              comment: `Status moved to ${patch.status}`,
            },
          ];

          // Sync corresponding vehicle status: if In Progress -> is "Maintenance"; if Completed -> is "Available"
          if (patch.status === "In Progress") {
            onUpdateVehicle(m.vehicleId, { status: "Maintenance" });
          } else if (patch.status === "Completed") {
            onUpdateVehicle(m.vehicleId, { status: "Available" });
          }

          return { ...m, ...patch, timeline: nextTimeline };
        }
        return m;
      }),
    );
  };

  const onScheduleMaintenance = (newMaint) => {
    setMaintenances((prev) => [newMaint, ...prev]);
    onUpdateVehicle(newMaint.vehicleId, { status: "Maintenance" });
    triggerSystemNotification(
      "Service Scheduled",
      `Maintenance ticket ${newMaint.id} scheduled for ${newMaint.vehicleName.split(" (")[0]}.`,
      "warning",
    );
  };

  // Expenses
  const onAddExpense = (newExp) => {
    setExpenses((prev) => [newExp, ...prev]);
    triggerSystemNotification(
      "Transaction Logged",
      `Expense amounting to $${newExp.amount} logged under vehicle ref.`,
      "info",
    );
  };

  // Notification management
  const triggerSystemNotification = (type, text, severity) => {
    const freshNotif = {
      id: `n-${Date.now()}`,
      type: type,
      text: text,
      isRead: false,
      time: "Just now",
      severity: severity,
    };
    setNotifications((prev) => [freshNotif, ...prev]);
  };

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  // Page Routing Layout switcher
  const renderActivePage = () => {
    switch (activePage) {
      case "dashboard":
        return (
          <Dashboard
            vehicles={vehicles}
            drivers={drivers}
            trips={trips}
            maintenances={maintenances}
          />
        );
      case "vehicles":
        return (
          <Vehicles
            vehicles={vehicles}
            onAddVehicle={onAddVehicle}
            onUpdateVehicle={onUpdateVehicle}
            trips={trips}
            maintenances={maintenances}
            expenses={expenses}
          />
        );
      case "drivers":
        return (
          <Drivers
            drivers={drivers}
            onUpdateDriver={onUpdateDriver}
            trips={trips}
          />
        );
      case "trips":
        return (
          <Trips
            trips={trips}
            vehicles={vehicles}
            drivers={drivers}
            onDispatchTrip={onDispatchTrip}
            onSaveDraftTrip={onSaveDraftTrip}
            onUpdateTripStatus={onUpdateTripStatus}
          />
        );
      case "maintenance":
        return (
          <Maintenance
            maintenances={maintenances}
            onUpdateMaintenance={onUpdateMaintenance}
            onScheduleMaintenance={onScheduleMaintenance}
          />
        );
      case "fuel-expenses":
        return (
          <Expenses
            expenses={expenses}
            vehicles={vehicles}
            onAddExpense={onAddExpense}
          />
        );
      case "reports":
        return <Reports />;
      case "settings":
        return <Settings />;

      // Separate lists panel
      case "notifications":
=======
  const onQuickAction = (action) => {
    if (action === 'create-trip')          setActivePage('trips');
    if (action === 'add-driver')           setActivePage('drivers');
    if (action === 'schedule-maintenance') setActivePage('maintenance');
  };

  const renderPage = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center h-64 gap-3 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-sm font-medium">Loading fleet data…</p>
        </div>
      );
    }
    switch (activePage) {
      case 'dashboard':
        return <Dashboard vehicles={vehicles} drivers={drivers} trips={trips}
                  maintenances={maintenances} notifications={notifications}
                  setCurrentTab={setActivePage} onQuickAction={onQuickAction} />;
      case 'vehicles':
        return <Vehicles vehicles={vehicles} onAddVehicle={onAddVehicle}
                  onUpdateVehicle={onUpdateVehicle} trips={trips}
                  maintenances={maintenances} expenses={expenses} fuelLogs={fuelLogs} />;
      case 'drivers':
        return <Drivers drivers={drivers} onAddDriver={onAddDriver}
                  onUpdateDriver={onUpdateDriver} trips={trips} />;
      case 'trips':
        return <Trips trips={trips} vehicles={vehicles} drivers={drivers}
                  onDispatchTrip={onDispatchTrip} onSaveDraftTrip={onSaveDraftTrip}
                  onUpdateTripStatus={onUpdateTripStatus} />;
      case 'maintenance':
        return <Maintenance maintenances={maintenances} vehicles={vehicles}
                  onUpdateMaintenance={onUpdateMaintenance}
                  onScheduleMaintenance={onScheduleMaintenance} />;
      case 'fuel-expenses':
        return <Expenses expenses={expenses} vehicles={vehicles} onAddExpense={onAddExpense} />;
      case 'reports':
        return <Reports trips={trips} expenses={expenses} vehicles={vehicles} drivers={drivers} />;
      case 'settings':
        return <Settings />;
      case 'notifications':
>>>>>>> 02c6a7ac7346820ed663f50ff6619d8f98478113
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Workspace Notification Logs
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Audit log of system telemetry alerts.
                </p>
              </div>
              {notifications.length > 0 && (
                <Button variant="outline" size="sm" onClick={handleClearAll}>Clear all entries</Button>
              )}
            </div>
            <Card className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 p-4">
<<<<<<< HEAD
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="py-3 flex justify-between items-start gap-4 text-xs font-semibold text-slate-700 dark:text-slate-350"
                >
=======
              {notifications.map(n => (
                <div key={n.id} className="py-3 flex justify-between items-start gap-4 text-xs font-semibold text-slate-700 dark:text-slate-300">
>>>>>>> 02c6a7ac7346820ed663f50ff6619d8f98478113
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${n.isRead ? "bg-slate-300" : "bg-primary"}`}
                      />
                      <span className="font-bold text-slate-900 dark:text-white">
                        {n.type}
                      </span>
                    </div>
                    <p className="pl-4 text-slate-500 font-medium leading-relaxed">
                      {n.text}
                    </p>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">
                    {n.time}
                  </span>
                </div>
              ))}
              {notifications.length === 0 && (
                <div className="p-8 text-center text-slate-400">
                  All notifications cleared.
                </div>
              )}
            </Card>
          </div>
        );
      default:
        return null;
    }
  };

  return (
<<<<<<< HEAD
    <div
      className={`min-h-screen ${
        theme === "dark" ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      {/* Sidebar navigation */}
      <Sidebar
        currentTab={activePage}
        setCurrentTab={setActivePage}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Main Content shell */}
      <div
        className={`transition-all duration-300 min-h-screen flex flex-col ${sidebarOpen ? "lg:pl-64" : "lg:pl-20"}`}
      >
        <Navbar
          toggleSidebar={() => setSidebarOpen((prev) => !prev)}
          onNotificationClick={() => setIsNotificationOpen(true)}
          notifications={notifications}
        />

=======
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans antialiased text-slate-900 dark:text-slate-200">
      <Sidebar currentTab={activePage} setCurrentTab={setActivePage}
               isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div className={`transition-all duration-300 min-h-screen flex flex-col ${sidebarOpen ? 'lg:pl-64' : 'lg:pl-20'}`}>
        <Navbar toggleSidebar={() => setSidebarOpen(p => !p)}
                onNotificationClick={() => setIsNotificationOpen(true)}
                notifications={notifications} />
>>>>>>> 02c6a7ac7346820ed663f50ff6619d8f98478113
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-24">
          {renderPage()}
        </main>
      </div>

      {/* Notification drawer */}
      {isNotificationOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
<<<<<<< HEAD
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsNotificationOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-md w-full flex pl-10">
            <div className="w-screen max-w-md transform bg-white dark:bg-slate-900 shadow-2xl flex flex-col h-full ring-1 ring-black/5">
              {/* Header */}
=======
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
               onClick={() => setIsNotificationOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-md w-full flex pl-10">
            <div className="w-screen max-w-md bg-white dark:bg-slate-900 shadow-2xl flex flex-col h-full ring-1 ring-black/5">
>>>>>>> 02c6a7ac7346820ed663f50ff6619d8f98478113
              <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-[#315098]" />
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Workspace Alerts
                  </h2>
                </div>
                <button onClick={() => setIsNotificationOpen(false)}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {notifications.length > 0 && (
<<<<<<< HEAD
                <div className="px-6 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-805 flex justify-between items-center text-xs">
                  <button
                    onClick={handleMarkAllRead}
                    className="text-[#315098] font-bold hover:underline cursor-pointer flex items-center gap-1"
                  >
=======
                <div className="px-6 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                  <button onClick={handleMarkAllRead} className="text-primary font-bold hover:underline cursor-pointer flex items-center gap-1">
>>>>>>> 02c6a7ac7346820ed663f50ff6619d8f98478113
                    <CheckCheck className="w-4 h-4" /> Mark all read
                  </button>
                  <button onClick={handleClearAll} className="text-danger font-bold hover:underline cursor-pointer flex items-center gap-1">
                    <Trash2 className="w-4 h-4" /> Clear all
                  </button>
                </div>
              )}

              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
<<<<<<< HEAD
                {notifications.map((notif) => {
                  const getSeverityBorder = (sev) => {
                    if (sev === "danger")
                      return "border-red-500 bg-red-500/[0.02]";
                    if (sev === "warning")
                      return "border-amber-500 bg-amber-500/[0.02]";
                    if (sev === "success")
                      return "border-emerald-500 bg-[#AFBDB0]/200/[0.02]";
                    return "border-indigo-500 bg-[#315098]/100/[0.02]";
                  };

                  return (
                    <div
                      key={notif.id}
                      className={`p-3.5 rounded-xl border-l-4 border transition-all text-xs flex gap-3 justify-between ${getSeverityBorder(
                        notif.severity,
                      )} ${notif.isRead ? "opacity-65" : ""}`}
                    >
                      <div className="space-y-1 z-10">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-905 dark:text-white">
                            {notif.type}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">
                            {notif.time}
                          </span>
                        </div>
                        <p className="text-slate-550 dark:text-slate-400 leading-normal font-medium">
                          {notif.text}
                        </p>
=======
                {notifications.map(notif => {
                  const border =
                    notif.severity === 'danger'  ? 'border-red-500 bg-red-500/[0.02]' :
                    notif.severity === 'warning' ? 'border-amber-500 bg-amber-500/[0.02]' :
                    notif.severity === 'success' ? 'border-emerald-500 bg-emerald-500/[0.02]' :
                                                   'border-indigo-500 bg-indigo-500/[0.02]';
                  return (
                    <div key={notif.id}
                         className={`p-3.5 rounded-xl border-l-4 border text-xs flex gap-3 justify-between ${border} ${notif.isRead ? 'opacity-65' : ''}`}>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900 dark:text-white">{notif.type}</span>
                          <span className="text-[10px] text-slate-400">{notif.time}</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 leading-normal font-medium">{notif.text}</p>
>>>>>>> 02c6a7ac7346820ed663f50ff6619d8f98478113
                      </div>
                      {!notif.isRead && (
<<<<<<< HEAD
                        <button
                          onClick={() => handleMarkRead(notif.id)}
                          className="p-1 h-fit rounded border border-slate-201 text-slate-400 hover:text-[#22C55E] hover:border-emerald-500 cursor-pointer self-start shrink-0"
                          title="Mark as read"
                        >
=======
                        <button onClick={() => handleMarkRead(notif.id)}
                                className="p-1 h-fit rounded border border-slate-200 text-slate-400 hover:text-emerald-600 hover:border-emerald-500 cursor-pointer self-start shrink-0">
>>>>>>> 02c6a7ac7346820ed663f50ff6619d8f98478113
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
                {notifications.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center py-20">
                    <CheckCircle className="w-10 h-10 text-emerald-500 mb-2" />
                    <p className="font-bold text-slate-800 dark:text-white">
                      Workspace is Quiet
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      All telemetry checks are clear.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <ApplicationShell />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
