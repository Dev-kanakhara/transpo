import React from "react";
import {
  Truck,
  Users,
  Compass,
  Wrench,
  TrendingUp,
  Flame,
  AlertTriangle,
  DollarSign,
  Gauge,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
} from "lucide-react";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { useAuth } from "../context/AuthContext";
import { Button, Card } from "../components/ui/BaseComponents";
import {
  MOCK_VEHICLES,
  MOCK_DRIVERS,
  MOCK_TRIPS,
  NOTIFICATIONS,
  REPORT_ANALYTICS,
} from "../data/mockData";

export default function Dashboard({ setCurrentTab, onQuickAction }) {
  const { user } = useAuth();

  // ---------------- OPERATIONS DATA COMPUTATION ----------------
  const totalVehicles = MOCK_VEHICLES.length;
  const availableVehicles = MOCK_VEHICLES.filter(
    (v) => v.status === "Available",
  ).length;
  const onTripVehicles = MOCK_VEHICLES.filter(
    (v) => v.status === "On Trip",
  ).length;
  const maintenanceVehicles = MOCK_VEHICLES.filter(
    (v) => v.status === "Maintenance",
  ).length;
  const retiredVehicles = MOCK_VEHICLES.filter(
    (v) => v.status === "Retired",
  ).length;

  const totalDrivers = MOCK_DRIVERS.length;
  const onDutyDrivers = MOCK_DRIVERS.filter(
    (d) => d.status === "On Trip",
  ).length;
  const availableDrivers = MOCK_DRIVERS.filter(
    (d) => d.status === "Available",
  ).length;

  const activeTrips = MOCK_TRIPS.filter((t) =>
    ["Dispatched", "On Route"].includes(t.status),
  ).length;
  const pendingTrips = MOCK_TRIPS.filter((t) =>
    ["Draft", "Assigned"].includes(t.status),
  ).length;
  const completedTrips = MOCK_TRIPS.filter(
    (t) => t.status === "Completed",
  ).length;

  // Utilisation formula: (On Trip + Maintenance) / Active assets
  const fleetUtilization = Math.round(
    ((onTripVehicles + maintenanceVehicles) /
      (totalVehicles - retiredVehicles)) *
      100,
  );

  // Costs summary Mock Values
  const totalFuelLiters = 700;
  const avgFuelCost = 1015;
  const monthlyRevenue = 8100;
  const monthlyExpense = 3450;
  const netProfit = monthlyRevenue - monthlyExpense;

  // Recharts Status Chart Mapping
  const statusPieData = [
    { name: "Available", value: availableVehicles, color: "#10B981" },
    { name: "On Trip", value: onTripVehicles, color: "#6C4CF1" },
    { name: "Maintenance", value: "#d1", color: "#F59E0B" }, // map correctly
    { name: "Retired", value: retiredVehicles, color: "#EF4444" },
  ].filter((d) => d.value > 0);

  // Correct values for status PIE
  const cleanStatusPieData = [
    { name: "Available", value: availableVehicles, color: "#10B981" },
    { name: "On Trip", value: onTripVehicles, color: "#6C4CF1" },
    { name: "In Service", value: maintenanceVehicles, color: "#F59E0B" },
    { name: "Retired", value: retiredVehicles, color: "#EF4444" },
  ];

  // Filters for License issues
  const activeAlerts = NOTIFICATIONS.filter(
    (n) => !n.isRead && ["danger", "warning"].includes(n.severity),
  );

  // Quick Action gates using RBAC
  const canQuickAction = (allowed) => allowed.includes(user?.role);
  // Dashboard metrics
  const activeAssets = totalVehicles - retiredVehicles;

  // Shared chart tooltip styles
  const chartTooltipStyle = {
    background: "#0F172A",
    color: "#fff",
    borderRadius: "8px",
    fontSize: "12px",
  };
  //kpiCards-------------------------------------------------------------------------
  const kpiCards = [
    {
      title: "Fleet Summary",
      value: totalVehicles - retiredVehicles,
      suffix: "active",
      desc: (
        <>
          <span className="text-emerald-500 font-bold">
            {availableVehicles} ready
          </span>{" "}
          • {maintenanceVehicles} in maintenance
        </>
      ),
      icon: Truck,
      iconClass: "text-[#315098] bg-[#315098]/10 border-indigo-100/50",
      animation: "animate-pulse",
    },
    {
      title: "Duty Drivers",
      value: totalDrivers,
      suffix: "registered",
      desc: (
        <>
          <span className="text-indigo-500 font-bold">
            {onDutyDrivers} on trip
          </span>{" "}
          • {availableDrivers} available
        </>
      ),
      icon: Users,
      iconClass: "text-[#315098] bg-[#8CA8BE]/20 border-blue-100/50",
    },
    {
      title: "Fleet Utilization",
      value: `${fleetUtilization}%`,
      desc: (
        <>
          <ArrowUpRight className="inline w-3.5 h-3.5 text-emerald-500" />
          <span className="ml-1 text-emerald-500 font-bold">+2.4%</span> vs last
          month
        </>
      ),
      icon: Gauge,
      iconClass: "text-[#22C55E] bg-[#AFBDB0]/20 border-emerald-100/50",
    },
    {
      title: "Net Op. Profit",
      value: `$${netProfit.toLocaleString()}`,
      desc: `Rev: $${monthlyRevenue.toLocaleString()} • Exp: $${monthlyExpense.toLocaleString()}`,
      icon: DollarSign,
      iconClass: "text-[#315098] bg-[#FBD0E0]/30 border-purple-100/50",
      animation: "animate-bounce",
      style: { animationDuration: "3s" },
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Operations Control Tower
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time status overview of vehicles, drivers, and operations.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onQuickAction("add-driver")}
            disabled={!canQuickAction(["Fleet Manager"])}
            title="Fleet Manager Only"
          >
            <Plus className="w-4 h-4" /> Add Driver
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onQuickAction("schedule-maintenance")}
            disabled={!canQuickAction(["Fleet Manager", "Dispatcher"])}
            title="Dispatcher & Managers"
          >
            <Plus className="w-4 h-4" /> Schedule Maintenance
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onQuickAction("create-trip")}
            disabled={!canQuickAction(["Fleet Manager", "Dispatcher"])}
            className="shadow-sm"
          >
            <Plus className="w-4 h-4" /> Dispatch Trip
          </Button>
        </div>
      </div>

      {/*--------------------------- KPI Cards Grid ------------------------------*/}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map(
          ({
            title,
            value,
            suffix,
            desc,
            icon: Icon,
            iconClass,
            animation,
            style,
          }) => (
            <Card
              key={title}
              className="hover:scale-[1.01] transition-transform"
            >
              <div className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {title}
                  </p>

                  <h3 className="mt-2 text-2xl font-extrabold text-slate-950 dark:text-white">
                    {value}
                    {suffix && (
                      <span className="ml-1 text-xs font-semibold text-slate-400">
                        {suffix}
                      </span>
                    )}
                  </h3>

                  <p className="mt-1 text-[11px] text-slate-450">{desc}</p>
                </div>

                <div
                  className={`w-12 h-12 rounded-xl border dark:bg-slate-800 dark:border-slate-700 flex items-center justify-center ${iconClass}`}
                >
                  <Icon
                    className={`w-6 h-6 ${animation || ""}`}
                    style={style}
                  />
                </div>
              </div>
            </Card>
          ),
        )}
      </div>
      {/* -------------------------Analytics Charts Row -----------------*/}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fleet Status Pie Chart */}
        <Card className="lg:col-span-1 flex flex-col">
          <div className="px-5 py-4.5 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Active Fleet Status
            </h2>
          </div>

          <div className="p-5">
            <div className="relative flex h-56 items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cleanStatusPieData}
                    dataKey="value"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {cleanStatusPieData.map(({ color }, i) => (
                      <Cell key={i} fill={color} />
                    ))}
                  </Pie>

                  <Tooltip contentStyle={chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-slate-900 dark:text-white">
                  {activeAssets}
                </span>
                <p className="text-[10px] font-semibold uppercase text-slate-550 dark:text-slate-450">
                  Active Assets
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Trips Dispatch Efficiency Chart */}
        <Card className="lg:col-span-1">
          <div className="border-b border-slate-100 px-5 py-4.5 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Target Trips Performance
            </h2>
          </div>

          <div className="p-5">
            <div className="h-68">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={REPORT_ANALYTICS.monthlyTrips}
                  margin={{ top: 10, right: 10, left: -20 }}
                >
                  <CartesianGrid
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    stroke="#64748B"
                    fontSize={11}
                    tickLine={false}
                  />

                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} />

                  <Tooltip contentStyle={chartTooltipStyle} />

                  <Legend
                    verticalAlign="top"
                    height={36}
                    iconSize={10}
                    wrapperStyle={{ fontSize: 11 }}
                  />

                  <Bar
                    dataKey="trips"
                    name="Dispatched"
                    fill="#6C4CF1"
                    radius={[4, 4, 0, 0]}
                  />

                  <Bar
                    dataKey="completed"
                    name="Delivered"
                    fill="#10B981"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Fuel & OpEx cost line trends */}
        <Card className="lg:col-span-1">
          <div className="px-5 py-4.5 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
              Operating Expenditures
              <span className="text-[10px] text-slate-400 font-normal">
                Monthly USD
              </span>
            </h2>
          </div>
          <div className="p-5">
            <div className="h-68">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={REPORT_ANALYTICS.fuelConsumptionTrend}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />
                  <XAxis
                    dataKey="month"
                    stroke="#64748B"
                    fontSize={11}
                    tickLine={false}
                  />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "#0F172A",
                      color: "#fff",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Legend verticalAlign="top" height={36} iconSize={10} />
                  <Line
                    type="monotone"
                    dataKey="fuelCost"
                    name="Fuel Logs"
                    stroke="#7C3AED"
                    strokeWidth={2}
                    activeDot={{ r: 6 }}
                    dot={true}
                  />
                  <Line
                    type="monotone"
                    dataKey="operCost"
                    name="Other Opex"
                    stroke="#EA580C"
                    strokeWidth={2}
                    dot={true}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Row: Recent Trips & Operations Warnings / Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Trips table */}
        <Card className="lg:col-span-8 overflow-hidden">
          <div className="px-5 py-4.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Active Operational Queue
            </h2>
            <button
              onClick={() => setCurrentTab("trips")}
              className="text-xs font-semibold text-[#315098] hover:underline flex items-center gap-1 cursor-pointer"
            >
              All Trips Dashboard <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 font-semibold text-slate-500">
                  <th className="px-5 py-3">Trip ID</th>
                  <th className="px-5 py-3">Destinations</th>
                  <th className="px-5 py-3">Assigned Vehicle</th>
                  <th className="px-5 py-3">Driver</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {MOCK_TRIPS.slice(0, 3).map((trip) => {
                  const statusVariants = {
                    Draft: "neutral",
                    Assigned: "info",
                    Dispatched: "info",
                    "On Route": "warning",
                    Completed: "success",
                    Cancelled: "danger",
                  };
                  return (
                    <tr
                      key={trip.id}
                      className="hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">
                        {trip.id}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-xs text-slate-400">
                          Src: {trip.source.split(",")[0]}
                        </p>
                        <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                          To: {trip.destination.split(",")[0]}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-slate-650 dark:text-slate-350">
                        {trip.vehicleName.split("(")[0]}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-slate-700 dark:text-slate-200">
                        {trip.driverName}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full border border-current ${
                            trip.status === "Completed"
                              ? "text-[#22C55E] bg-[#AFBDB0]/20 dark:bg-emerald-950/20"
                              : trip.status === "On Route"
                                ? "text-amber-600 bg-amber-50 dark:bg-amber-950/20"
                                : trip.status === "Cancelled"
                                  ? "text-rose-600 bg-rose-50 dark:bg-rose-950/20"
                                  : "text-indigo-600 bg-[#315098]/10 dark:bg-indigo-900/20"
                          }`}
                        >
                          {trip.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Warning Board & Audits */}
        <Card className="lg:col-span-4 flex flex-col">
          <div className="px-5 py-4.5 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
              Critical Exceptions Board
              {activeAlerts.length > 0 && (
                <span className="w-2.5 h-2.5 rounded-full bg-danger animate-ping" />
              )}
            </h2>
          </div>

          <div className="p-5 flex-1 space-y-4 overflow-y-auto max-h-75">
            {activeAlerts.length > 0 ? (
              activeAlerts.map((alert) => {
                const colors =
                  alert.severity === "danger"
                    ? "border-red-200 bg-red-50 text-red-700 dark:bg-red-950/20 dark:border-red-900/40 dark:text-red-400"
                    : "border-amber-200 bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:border-amber-900/40 dark:text-amber-400";

                return (
                  <div
                    key={alert.id}
                    className={`p-3 rounded-lg border flex gap-3 text-xs leading-normal font-medium ${colors}`}
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[10px]">
                        {alert.type}
                      </p>
                      <p className="mt-0.5">{alert.text}</p>
                      <span className="inline-block mt-1 text-[10px] text-slate-450 dark:text-slate-400 font-normal">
                        {alert.time}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center py-6">
                <ShieldCheck className="w-10 h-10 text-emerald-500 mb-2" />
                <p className="text-xs font-semibold text-slate-800 dark:text-white">
                  Clean Health Status
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  No critical issues or warnings found.
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
