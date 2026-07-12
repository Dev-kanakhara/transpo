import React, { useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    User,
    FileText,
    Compass,
    HeartPulse,
    Calendar,
    Mail,
    Phone,
    ShieldAlert,
    Award,
    Info,
    UserX,
    UserCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Badge } from '../components/ui/BaseComponents';
import { Drawer, Tabs } from '../components/ui/OverlaysAndTabs';

export default function Drivers({
    drivers = [],
    onUpdateDriver,
    trips = []
}) {
    const { user, checkRole } = useAuth();

    // States
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [selectedDriver, setSelectedDriver] = useState(null);
    const [detailTab, setDetailTab] = useState('overview');

    // Filter list
    const filteredDrivers = drivers.filter(d => {
        const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
            d.licenseNumber.toLowerCase().includes(search.toLowerCase());

        let matchesStatus = true;
        if (statusFilter !== 'All') {
            if (statusFilter === 'Expired License') {
                matchesStatus = d.status === 'Expired License';
            } else {
                matchesStatus = d.status === statusFilter;
            }
        }
        return matchesSearch && matchesStatus;
    });

    const getDriverStatusColor = (status) => {
        switch (status) {
            case 'Available': return 'success';
            case 'On Trip': return 'info';
            case 'Off Duty': return 'neutral';
            case 'Suspended': return 'danger';
            case 'Expired License': return 'danger';
            default: return 'neutral';
        }
    };

    const getSafetyScoreColor = (score) => {
        if (score >= 90) return 'text-emerald-500';
        if (score >= 80) return 'text-indigo-500';
        if (score >= 70) return 'text-amber-500';
        return 'text-danger animate-pulse font-bold';
    };

    const handleStatusChange = (driverId, newStatus) => {
        onUpdateDriver(driverId, { status: newStatus });
        if (selectedDriver?.id === driverId) {
            setSelectedDriver(prev => ({ ...prev, status: newStatus }));
        }
    };

    const driverTrips = selectedDriver ? trips.filter(t => t.driverId === selectedDriver.id) : [];

    // Mock Incidents data mapped by driver id
    const driverIncidents = {
        'd1': [],
        'd2': [],
        'd3': [
            { id: 'inc-1', type: 'Administrative', date: '2023-05-15', severity: 'warning', text: 'Expired Commercial driving license warning issued' }
        ],
        'd4': [
            { id: 'inc-2', type: 'Speeding Alert', date: '2026-06-12', severity: 'danger', text: 'Recorded 92mph in a 65mph cargo freight zone' },
            { id: 'inc-3', type: 'Hard Braking Event', date: '2026-06-20', severity: 'warning', text: 'Telemetry reported 12m/s² retardation event near tolls' }
        ],
        'd5': [],
        'd6': []
    };

    const activeIncidents = selectedDriver ? (driverIncidents[selectedDriver.id] || []) : [];

    return (
        <div className="space-y-6">

            {/* Page Title */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Commercial Drivers Roster</h1>
                <p className="text-sm text-slate-505 dark:text-slate-400 mt-1">
                    Monitor safety compliance scores, licenses, and duty statuses.
                </p>
            </div>

            {/* Filter Quick-Bar */}
            <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4 border-slate-200 dark:border-slate-800">
                <div className="relative max-w-sm w-full">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search driver name or license..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-semibold"
                    />
                </div>

                {/* Filter pills */}
                <div className="flex flex-wrap gap-1.5 self-start md:self-auto">
                    {['All', 'Available', 'On Trip', 'Suspended', 'Off Duty', 'Expired License'].map(status => {
                        const isActive = statusFilter === status;
                        return (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${isActive
                                        ? 'bg-primary text-white border-primary shadow-sm'
                                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-850 dark:hover:bg-slate-800/50'
                                    }`}
                            >
                                {status}
                            </button>
                        );
                    })}
                </div>
            </Card>

            {/* Driver cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDrivers.map(driver => (
                    <Card
                        key={driver.id}
                        className="flex flex-col hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg transition-all cursor-pointer group"
                        onClick={() => {
                            setSelectedDriver(driver);
                            setDetailTab('overview');
                        }}
                    >
                        <div className="p-5 flex-1 space-y-4">

                            {/* Profile Card Banner */}
                            <div className="flex gap-4 items-center">
                                <div className="w-14 h-14 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 flex-shrink-0 relative">
                                    <img src={driver.photo} alt={driver.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="min-w-0">
                                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white truncate group-hover:text-primary transition-colors">
                                        {driver.name}
                                    </h3>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <Badge variant={getDriverStatusColor(driver.status)}>
                                            {driver.status}
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                            {/* Metric Quick Stats */}
                            <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 text-center">
                                <div>
                                    <p className="text-[10px] text-slate-450 uppercase font-semibold">Trips Done</p>
                                    <p className="font-extrabold text-sm text-slate-800 dark:text-white mt-0.5">{driver.tripsCompleted}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-450 uppercase font-semibold">Safety score</p>
                                    <p className={`font-black text-sm mt-0.5 ${getSafetyScoreColor(driver.safetyScore)}`}>
                                        {driver.safetyScore}/100
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-450 uppercase font-semibold">License type</p>
                                    <p className="font-bold text-xs text-slate-800 dark:text-white mt-1 uppercase truncate">{driver.licenseCategory.split(' ')[0]}</p>
                                </div>
                            </div>

                            {/* License Details */}
                            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 font-medium">
                                <div className="flex justify-between">
                                    <span>DL Ref:</span>
                                    <span className="font-mono font-bold text-slate-750 dark:text-slate-202">{driver.licenseNumber}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>DL Expiry:</span>
                                    <span className={`${driver.status === 'Expired License' ? 'text-danger font-bold uppercase animate-pulse' : ''}`}>{driver.expiryDate}</span>
                                </div>
                            </div>

                        </div>

                        {/* Card footer details */}
                        <div className="px-5 py-3.5 bg-slate-50/50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-xs flex items-center justify-between text-slate-450">
                            <span className="truncate flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {driver.email}</span>
                        </div>
                    </Card>
                ))}
            </div>

            {/* ---------------- DRIVER COMPLIANCE DETAILS DRAWER ---------------- */}
            <Drawer
                isOpen={!!selectedDriver}
                onClose={() => setSelectedDriver(null)}
                title={selectedDriver?.name || 'Driver Information'}
                size="lg"
            >
                {selectedDriver && (
                    <div className="flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/50">
                        {/* Top overview panel */}
                        <div className="p-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-105 border border-slate-200 dark:border-slate-700">
                                        <img src={selectedDriver.photo} alt={selectedDriver.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2.5 flex-wrap">
                                            <span className="font-extrabold text-lg text-slate-900 dark:text-white">{selectedDriver.name}</span>
                                            <Badge variant={getDriverStatusColor(selectedDriver.status)}>{selectedDriver.status}</Badge>
                                        </div>
                                        <p className="text-xs text-slate-500 mt-1">{selectedDriver.email}</p>
                                    </div>
                                </div>

                                {/* Safety Actions buttons (Safety Officer & Managers only) */}
                                {canQuickAction(['Fleet Manager', 'Safety Officer']) && selectedDriver.status !== 'Expired License' && (
                                    <div className="flex gap-2 self-stretch sm:self-auto">
                                        {selectedDriver.status === 'Suspended' ? (
                                            <Button
                                                variant="success"
                                                size="sm"
                                                onClick={() => handleStatusChange(selectedDriver.id, 'Available')}
                                                className="flex items-center gap-1"
                                            >
                                                <UserCheck className="w-4 h-4" /> Lift Suspension
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() => handleStatusChange(selectedDriver.id, 'Suspended')}
                                                className="flex items-center gap-1"
                                            >
                                                <UserX className="w-4 h-4" /> Suspend Driver
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Subtabs nested */}
                            <Tabs
                                className="mt-6"
                                activeTab={detailTab}
                                onChange={setDetailTab}
                                tabs={[
                                    { id: 'overview', label: 'Overview', icon: <User className="w-4 h-4" /> },
                                    { id: 'trips', label: 'Trips History', icon: <Compass className="w-4 h-4" /> },
                                    { id: 'performance', label: 'Performance Standards', icon: <Award className="w-4 h-4" /> },
                                    { id: 'documents', label: 'Compliance Docs', icon: <FileText className="w-4 h-4" /> },
                                    { id: 'incidents', label: `Incidents (${activeIncidents.length})`, icon: <ShieldAlert className="w-4 h-4" /> }
                                ]}
                            />
                        </div>

                        {/* TAB CONTENTS */}
                        <div className="p-6 flex-1 overflow-y-auto max-h-[55vh]">

                            {/* Tab 1: Overview */}
                            {detailTab === 'overview' && (
                                <div className="space-y-6">
                                    {/* Driver facts */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <Card className="p-4 bg-white dark:bg-slate-900 space-y-2.5 text-xs">
                                            <h4 className="font-bold text-slate-805 dark:text-white uppercase tracking-wider text-[10px]">Contact Info</h4>
                                            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-slate-400" /> {selectedDriver.contact}</p>
                                            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-slate-400" /> {selectedDriver.email}</p>
                                        </Card>

                                        <Card className="p-4 bg-white dark:bg-slate-900 space-y-2.5 text-xs">
                                            <h4 className="font-bold text-slate-805 dark:text-white uppercase tracking-wider text-[10px]">Duty Statistics</h4>
                                            <p>Trips Completed: <strong>{selectedDriver.tripsCompleted} Dispatches</strong></p>
                                            <p>Active Status: <strong className="text-primary">{selectedDriver.status}</strong></p>
                                        </Card>
                                    </div>

                                    {/* Health summary */}
                                    <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex gap-3 text-xs leading-normal">
                                        <HeartPulse className="w-5 h-5 text-emerald-500 shrink-0" />
                                        <div>
                                            <p className="font-bold text-slate-800 dark:text-white">Active Medical Certificate OK</p>
                                            <p className="text-slate-500 mt-0.5">Bi-annual DOT medical examiner check is current, next review scheduled for October 2026.</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tab 2: Trips */}
                            {detailTab === 'trips' && (
                                <div className="space-y-4">
                                    {driverTrips.length > 0 ? (
                                        driverTrips.map(trip => (
                                            <Card key={trip.id} className="p-4 bg-white dark:bg-slate-900 flex flex-col justify-between gap-3 text-xs">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-bold text-slate-800 dark:text-white">{trip.id}</span>
                                                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${trip.status === 'Completed' ? 'bg-emerald-100 text-emerald-805' : 'bg-indigo-100 text-indigo-805'
                                                        }`}>{trip.status}</span>
                                                </div>
                                                <div className="grid grid-cols-2 gap-2 text-slate-500 border-t border-b border-slate-100 dark:border-slate-800 py-2">
                                                    <p>Source: <strong>{trip.source.split(',')[0]}</strong></p>
                                                    <p>Dest: <strong>{trip.destination.split(',')[0]}</strong></p>
                                                    <p>Distance: <strong>{trip.distance} km</strong></p>
                                                    <p>Revenue: <strong className="text-emerald-600">${trip.expectedRevenue}</strong></p>
                                                </div>
                                                <p className="text-slate-450">Vehicle: <strong>{trip.vehicleName}</strong></p>
                                            </Card>
                                        ))
                                    ) : (
                                        <div className="p-8 text-center text-slate-450 text-xs">No trip history found.</div>
                                    )}
                                </div>
                            )}

                            {/* Tab 3: Performance standards */}
                            {detailTab === 'performance' && (
                                <div className="space-y-6">
                                    {/* Safety score dashboard */}
                                    <Card className="p-5 bg-white dark:bg-slate-900 flex flex-col sm:flex-row items-center gap-6 justify-around">
                                        <div className="relative w-28 h-28 flex items-center justify-center">
                                            <div className="absolute inset-0 rounded-full border-8 border-slate-100 dark:border-slate-800" />
                                            {/* Semi circular SVG overlay for score ring representation */}
                                            <svg className="w-full h-full transform -rotate-90">
                                                <circle
                                                    cx="56" cy="56" r="44"
                                                    stroke="currentColor"
                                                    strokeWidth="8"
                                                    fill="transparent"
                                                    className={
                                                        selectedDriver.safetyScore >= 90 ? 'text-emerald-500' :
                                                            selectedDriver.safetyScore >= 80 ? 'text-indigo-500' : 'text-amber-500'
                                                    }
                                                    strokeDasharray={276}
                                                    strokeDashoffset={276 - (selectedDriver.safetyScore / 100) * 276}
                                                />
                                            </svg>
                                            <div className="absolute text-center">
                                                <span className="text-2xl font-black text-slate-905 dark:text-white">{selectedDriver.safetyScore}</span>
                                                <p className="text-[9px] text-slate-400 uppercase font-bold mt-0.5">Rating</p>
                                            </div>
                                        </div>

                                        <div className="space-y-2 text-xs">
                                            <h4 className="font-bold text-slate-800 dark:text-white uppercase tracking-wider text-[10px]">Score Evaluation</h4>
                                            <p>• Fleet Target: <strong>&gt;85/100</strong></p>
                                            <p>• Hard Acceleration events: <strong className="text-emerald-600">0</strong> this month</p>
                                            <p>• Idle fuel efficiency: <strong className="text-indigo-600">Excellent</strong></p>
                                        </div>
                                    </Card>
                                </div>
                            )}

                            {/* Tab 4: Compliance documents */}
                            {detailTab === 'documents' && (
                                <div className="space-y-4">
                                    <Card className="p-4 bg-white dark:bg-slate-900 flex justify-between items-center text-xs">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded bg-indigo-50 text-primary dark:bg-slate-805">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 dark:text-white">Commercial Drivers License (CDL)</p>
                                                <p className="text-[10px] text-slate-450 mt-0.5">License Class: {selectedDriver.licenseCategory}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] text-slate-455">Expires:</span>
                                            <p className={`font-semibold ${selectedDriver.status === 'Expired License' ? 'text-danger font-black animate-pulse' : 'text-slate-800 dark:text-white'}`}>{selectedDriver.expiryDate}</p>
                                        </div>
                                    </Card>
                                </div>
                            )}

                            {/* Tab 5: Incidents list */}
                            {detailTab === 'incidents' && (
                                <div className="space-y-4">
                                    {activeIncidents.length > 0 ? (
                                        activeIncidents.map(inc => (
                                            <div
                                                key={inc.id}
                                                className={`p-3 rounded-lg border text-xs leading-normal flex gap-3 ${inc.severity === 'danger'
                                                        ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-956/20 dark:border-red-900/40 dark:text-red-400'
                                                        : 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-956/20 dark:border-amber-900/40 dark:text-amber-400'
                                                    }`}
                                            >
                                                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                                                <div>
                                                    <div className="flex justify-between items-center font-bold">
                                                        <span className="uppercase tracking-wider text-[10px]">{inc.type}</span>
                                                        <span>{inc.date}</span>
                                                    </div>
                                                    <p className="mt-1">{inc.text}</p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-10 text-center text-slate-400 text-xs">
                                            <Award className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                                            <p className="font-bold text-slate-800 dark:text-white">Perfect Compliance Score</p>
                                            <p className="text-[10px] text-slate-500 mt-0.5">No violations or warnings registered.</p>
                                        </div>
                                    )}
                                </div>
                            )}

                        </div>
                    </div>
                )}
            </Drawer>

        </div>
    );
}
