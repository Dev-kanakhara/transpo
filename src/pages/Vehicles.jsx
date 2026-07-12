import React, { useState } from 'react';
import {
    Plus,
    Search,
    Grid,
    List,
    Filter,
    FileText,
    Truck,
    Calendar,
    Fuel,
    CheckCircle,
    AlertCircle,
    Settings,
    DollarSign,
    Trash2,
    ClipboardList,
    X,
    Gauge,
    Compass,
    Wrench
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Badge, Input } from '../components/ui/BaseComponents';
import { Drawer, Tabs, Modal } from '../components/ui/OverlaysAndTabs';

export default function Vehicles({
    vehicles = [],
    onAddVehicle,
    onUpdateVehicle,
    onDeleteVehicle,
    drivers = [],
    trips = [],
    maintenances = [],
    fuelLogs = [],
    expenses = []
}) {
    const { user, checkRole } = useAuth();

    // UI states
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [typeFilter, setTypeFilter] = useState('All');
    const [regionFilter, setRegionFilter] = useState('All');

    // Detail Drawer state
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [detailTab, setDetailTab] = useState('overview');

    // Add Form state
    const [isAddOpen, setIsAddOpen] = useState(false);

    // Form submission state
    const [newVehicle, setNewVehicle] = useState({
        name: '',
        regNumber: '',
        model: '',
        type: 'Heavy Truck',
        capacity: '',
        acqCost: '',
        purchaseDate: new Date().toISOString().split('T')[0],
        fuelType: 'Diesel',
        odometer: '',
        fuelLevel: 100,
        mileage: '',
        status: 'Available',
        region: 'Northeast',
        insurance: '',
        insuranceExpiry: '',
        fitnessCert: '',
        fitnessExpiry: ''
    });

    const [formErrors, setFormErrors] = useState({});

    // ---------------- FILTER LOGIC ----------------
    const filteredVehicles = vehicles.filter(v => {
        const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase()) ||
            v.regNumber.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
        const matchesType = typeFilter === 'All' || v.type === typeFilter;
        const matchesRegion = regionFilter === 'All' || v.region === regionFilter;
        return matchesSearch && matchesStatus && matchesType && matchesRegion;
    });

    // Unique status, types, region scopes
    const vehicleTypes = ['All', 'Heavy Truck', 'Medium Box Truck', 'Electric Van'];
    const statusValues = ['All', 'Available', 'On Trip', 'Maintenance', 'Retired'];
    const regions = ['All', 'Northeast', 'Southwest', 'West Coast', 'Southeast', 'Northwest'];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Available': return 'success';
            case 'On Trip': return 'info';
            case 'Maintenance': return 'warning';
            case 'Retired': return 'danger';
            default: return 'neutral';
        }
    };

    const handleAddSubmit = (e) => {
        e.preventDefault();
        const errors = {};

        // Validations
        if (!newVehicle.name) errors.name = 'Vehicle Name is required';
        if (!newVehicle.regNumber) errors.regNumber = 'Registration Number is required';
        else if (vehicles.some(v => v.regNumber.toUpperCase() === newVehicle.regNumber.toUpperCase())) {
            errors.regNumber = 'Registration Number already exists in system';
        }
        if (!newVehicle.capacity || isNaN(newVehicle.capacity)) errors.capacity = 'Valid weight Capacity is required';
        if (!newVehicle.odometer || isNaN(newVehicle.odometer)) errors.odometer = 'Valid odometer is required';
        if (!newVehicle.mileage || isNaN(newVehicle.mileage)) errors.mileage = 'Valid mileage is required';
        if (!newVehicle.acqCost || isNaN(newVehicle.acqCost)) errors.acqCost = 'Acquisition cost must be a number';
        if (!newVehicle.insuranceExpiry) errors.insuranceExpiry = 'Insurance Expiration Date is required';
        if (!newVehicle.fitnessExpiry) errors.fitnessExpiry = 'Fitness Certification Expiry is required';

        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        // Submit
        const formatted = {
            ...newVehicle,
            id: `v-${Date.now()}`,
            capacity: Number(newVehicle.capacity),
            odometer: Number(newVehicle.odometer),
            mileage: Number(newVehicle.mileage),
            acqCost: Number(newVehicle.acqCost),
            fuelLevel: Number(newVehicle.fuelLevel),
            currentDriver: null,
            image: newVehicle.fuelType === 'Electric'
                ? 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600'
                : 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600',
            documents: {
                insurance: newVehicle.insurance || 'INS-' + Math.floor(100000 + Math.random() * 900000),
                insuranceExpiry: newVehicle.insuranceExpiry,
                fitnessCert: newVehicle.fitnessCert || 'FIT-' + Math.floor(1000 + Math.random() * 9000),
                fitnessExpiry: newVehicle.fitnessExpiry
            }
        };

        onAddVehicle(formatted);
        setIsAddOpen(false);

        // Reset Form
        setNewVehicle({
            name: '', regNumber: '', model: '', type: 'Heavy Truck', capacity: '', acqCost: '',
            purchaseDate: new Date().toISOString().split('T')[0], fuelType: 'Diesel', odometer: '',
            fuelLevel: 100, mileage: '', status: 'Available', region: 'Northeast',
            insurance: '', insuranceExpiry: '', fitnessCert: '', fitnessExpiry: ''
        });
        setFormErrors({});
    };

    const handleRetireClick = (vehicleId) => {
        onUpdateVehicle(vehicleId, { status: 'Retired', currentDriver: null });
        if (selectedVehicle?.id === vehicleId) {
            setSelectedVehicle(prev => ({ ...prev, status: 'Retired', currentDriver: null }));
        }
    };

    const handleStatusChangeBtn = (vehicleId, newStatus) => {
        onUpdateVehicle(vehicleId, { status: newStatus });
        if (selectedVehicle?.id === vehicleId) {
            setSelectedVehicle(prev => ({ ...prev, status: newStatus }));
        }
    };

    // ---------------- CONNECTED VEHICLE SUBDATA ----------------
    const vehicleTrips = selectedVehicle ? trips.filter(t => t.vehicleId === selectedVehicle.id) : [];
    const vehicleMaintenance = selectedVehicle ? maintenances.filter(m => m.vehicleId === selectedVehicle.id) : [];
    const vehicleFuel = selectedVehicle ? fuelLogs.filter(f => f.vehicleId === selectedVehicle.id) : [];
    const vehicleExpenses = selectedVehicle ? expenses.filter(e => e.vehicleId === selectedVehicle.id) : [];

    return (
        <div className="space-y-6">

            {/* Header operations row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Vehicle Asset Management</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Display, inspect, register, or retire transit assets.
                    </p>
                </div>

                {checkRole.isFleetManager && (
                    <Button variant="primary" size="sm" onClick={() => setIsAddOpen(true)}>
                        <Plus className="w-4.5 h-4.5" /> Add Vehicle
                    </Button>
                )}
            </div>

            {/* Grid Filters + Modes */}
            <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4 border-slate-205 dark:border-slate-800">

                {/* Search & dropdown filters */}
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    {/* Search bar */}
                    <div className="relative max-w-xs w-full">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search registration or name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary focus:bg-white dark:focus:bg-slate-950 transition-all font-medium"
                        />
                    </div>

                    <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 hidden md:block" />

                    {/* Type Filter */}
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <Filter className="w-3.5 h-3.5" /> Filter Type:
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 focus:outline-none text-slate-800 dark:text-slate-300 font-bold"
                        >
                            {vehicleTypes.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>

                    {/* Status Filter */}
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Filter Status:
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded px-2.5 py-1.5 focus:outline-none text-slate-800 dark:text-slate-305 font-bold"
                        >
                            {statusValues.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>

                {/* Views toggles */}
                <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden shrink-0">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 cursor-pointer transition-colors ${viewMode === 'grid' ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'bg-transparent text-slate-500 hover:text-slate-800'}`}
                        title="Grid Layout"
                    >
                        <Grid className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setViewMode('table')}
                        className={`p-2 border-l border-slate-200 dark:border-slate-800 cursor-pointer transition-colors ${viewMode === 'table' ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'bg-transparent text-slate-500 hover:text-slate-805'}`}
                        title="Table List Layout"
                    >
                        <List className="w-4 h-4" />
                    </button>
                </div>

            </Card>

            {/* Grid or Table Listing */}
            {filteredVehicles.length > 0 ? (
                viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredVehicles.map((vehicle) => (
                            <Card
                                key={vehicle.id}
                                className="flex flex-col h-full hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group"
                                onClick={() => {
                                    setSelectedVehicle(vehicle);
                                    setDetailTab('overview');
                                }}
                            >
                                {/* Vehicle Image Banner */}
                                <div className="h-44 bg-slate-100 dark:bg-slate-950 overflow-hidden relative border-b border-slate-100 dark:border-slate-805">
                                    <img
                                        src={vehicle.image}
                                        alt={vehicle.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3">
                                        <Badge variant={getStatusColor(vehicle.status)}>
                                            {vehicle.status}
                                        </Badge>
                                    </div>
                                    {/* Model tag */}
                                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-white text-[10px] font-bold">
                                        {vehicle.type}
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                    <div>
                                        <h3 className="font-extrabold text-slate-900 dark:text-white text-base truncate group-hover:text-primary transition-colors">
                                            {vehicle.name}
                                        </h3>
                                        <p className="font-mono text-xs font-semibold text-slate-400 mt-0.5">{vehicle.regNumber}</p>
                                    </div>

                                    {/* Fuel progress block */}
                                    <div className="space-y-1.5">
                                        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                                            <span className="flex items-center gap-1"><Fuel className="w-3.5 h-3.5 text-slate-400" /> Fuel Level</span>
                                            <span className={`${vehicle.fuelLevel <= 20 ? 'text-danger animate-pulse font-bold' : ''}`}>
                                                {vehicle.fuelLevel}%
                                            </span>
                                        </div>
                                        <div className="w-full h-2 bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-300 ${vehicle.fuelLevel <= 20 ? 'bg-danger' :
                                                    vehicle.fuelLevel <= 50 ? 'bg-warning' : 'bg-primary'
                                                    }`}
                                                style={{ width: `${vehicle.fuelLevel}%` }}
                                            />
                                        </div>
                                    </div>

                                    {/* Spec Items row */}
                                    <div className="grid grid-cols-2 gap-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs">
                                        <div>
                                            <p className="text-[10px] text-slate-450 uppercase font-semibold">Capacity</p>
                                            <p className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                                                {(vehicle.capacity / 1000).toFixed(1)} Tons
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-slate-450 uppercase font-semibold">Mileage</p>
                                            <p className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                                                {vehicle.odometer.toLocaleString()} km
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-5 py-3.5 bg-slate-50/50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-xs flex items-center justify-between text-slate-500">
                                    <span className="truncate">Driver: <strong>{vehicle.currentDriver || 'Unassigned'}</strong></span>
                                    <span className="font-semibold text-slate-450">{vehicle.region}</span>
                                </div>
                            </Card>
                        ))}
                    </div>
                ) : (
                    /* Table Layout view */
                    <Card className="overflow-hidden border-slate-200 dark:border-slate-800/80">
                        <div className="overflow-x-auto w-full">
                            <table className="w-full text-left text-sm border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 font-semibold text-slate-500 text-xs uppercase tracking-wider">
                                        <th className="px-6 py-3">Vehicle Details</th>
                                        <th className="px-6 py-3">Type</th>
                                        <th className="px-6 py-3">Odometer</th>
                                        <th className="px-6 py-3">Fuel / Energy</th>
                                        <th className="px-6 py-3">Active Driver</th>
                                        <th className="px-6 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                                    {filteredVehicles.map((vehicle) => (
                                        <tr
                                            key={vehicle.id}
                                            className="hover:bg-slate-100/50 dark:hover:bg-slate-800/20 cursor-pointer transition-colors"
                                            onClick={() => {
                                                setSelectedVehicle(vehicle);
                                                setDetailTab('overview');
                                            }}
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img src={vehicle.image} alt={vehicle.name} className="w-10 h-10 rounded-lg object-cover border border-slate-205 dark:border-slate-700" />
                                                    <div>
                                                        <p className="font-bold text-slate-900 dark:text-white leading-tight">{vehicle.name}</p>
                                                        <p className="font-mono text-[11px] text-slate-450 dark:text-slate-400 mt-0.5">{vehicle.regNumber}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-semibold text-slate-650 dark:text-slate-350">{vehicle.type}</td>
                                            <td className="px-6 py-4 font-mono font-medium text-slate-700 dark:text-slate-208">{vehicle.odometer.toLocaleString()} km</td>
                                            <td className="px-6 py-4">
                                                <div className="w-28 space-y-1">
                                                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold">
                                                        <span>{vehicle.fuelLevel}%</span>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                        <div className={`h-full rounded-full ${vehicle.fuelLevel <= 20 ? 'bg-danger' : 'bg-primary'}`} style={{ width: `${vehicle.fuelLevel}%` }} />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-300">{vehicle.currentDriver || 'Unassigned'}</td>
                                            <td className="px-6 py-4">
                                                <Badge variant={getStatusColor(vehicle.status)}>
                                                    {vehicle.status}
                                                </Badge>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                )
            ) : (
                /* Empty State */
                <Card className="py-12 flex flex-col items-center justify-center text-center">
                    <Truck className="w-12 h-12 text-slate-300 mb-3" />
                    <h2 className="text-base font-bold text-slate-800 dark:text-white">No Assets Found</h2>
                    <p className="text-xs text-slate-500 max-w-xs mt-1">
                        Try adjusting your filters or search matching.
                    </p>
                </Card>
            )}

            {/* ---------------- VEHICLE DETAIL DRAWER ---------------- */}
            <Drawer
                isOpen={!!selectedVehicle}
                onClose={() => setSelectedVehicle(null)}
                title={selectedVehicle?.name || 'Asset Details'}
                size="lg"
            >
                {selectedVehicle && (
                    <div className="flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/50">
                        {/* Header info card */}
                        <div className="p-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 dark:border-slate-700">
                                        <img src={selectedVehicle.image} alt={selectedVehicle.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className="font-extrabold text-lg text-slate-900 dark:text-white">{selectedVehicle.name}</span>
                                            <Badge variant={getStatusColor(selectedVehicle.status)}>{selectedVehicle.status}</Badge>
                                        </div>
                                        <p className="font-mono text-xs font-semibold text-slate-500 mt-1">{selectedVehicle.regNumber}</p>
                                    </div>
                                </div>

                                {/* Operations Buttons (Fleet Manager restricted) */}
                                {checkRole.isFleetManager && selectedVehicle.status !== 'Retired' && (
                                    <div className="flex gap-2 self-stretch sm:self-auto">
                                        {selectedVehicle.status !== 'Maintenance' ? (
                                            <Button
                                                variant="secondary"
                                                size="sm"
                                                onClick={() => handleStatusChangeBtn(selectedVehicle.id, 'Maintenance')}
                                            >
                                                Send to Shop
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="success"
                                                size="sm"
                                                onClick={() => handleStatusChangeBtn(selectedVehicle.id, 'Available')}
                                            >
                                                Complete Maintenance
                                            </Button>
                                        )}
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => handleRetireClick(selectedVehicle.id)}
                                        >
                                            Retire Asset
                                        </Button>
                                    </div>
                                )}
                            </div>

                            {/* Sub-tab navigation */}
                            <Tabs
                                className="mt-6"
                                activeTab={detailTab}
                                onChange={setDetailTab}
                                tabs={[
                                    { id: 'overview', label: 'Overview', icon: <Truck className="w-4 h-4" /> },
                                    { id: 'trips', label: 'Trip History', icon: <Compass className="w-4 h-4" /> },
                                    { id: 'maintenance', label: 'Maintenance Logs', icon: <Wrench className="w-4 h-4" /> },
                                    { id: 'expenses', label: 'Finance & Fuel', icon: <DollarSign className="w-4 h-4" /> },
                                    { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" /> },
                                ]}
                            />
                        </div>

                        {/* TAB CONTENTS */}
                        <div className="p-6 flex-1">

                            {/* Tab 1: Overview */}
                            {detailTab === 'overview' && (
                                <div className="space-y-6">
                                    {/* Grid details */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                        <Card className="p-4 border-slate-105/60 bg-white dark:bg-slate-900">
                                            <p className="text-[10px] text-slate-450 uppercase font-semibold">Vehicle Model</p>
                                            <p className="font-bold text-sm text-slate-800 dark:text-white mt-1">{selectedVehicle.model}</p>
                                        </Card>
                                        <Card className="p-4 border-slate-105/60 bg-white dark:bg-slate-900">
                                            <p className="text-[10px] text-slate-450 uppercase font-semibold">Tonnage Capacity</p>
                                            <p className="font-bold text-sm text-slate-800 dark:text-white mt-1">{(selectedVehicle.capacity / 1000).toLocaleString()} Tons</p>
                                        </Card>
                                        <Card className="p-4 border-slate-105/60 bg-white dark:bg-slate-900">
                                            <p className="text-[10px] text-slate-445 uppercase font-semibold">Fuel System</p>
                                            <p className="font-bold text-sm text-slate-800 dark:text-white mt-1">{selectedVehicle.fuelType}</p>
                                        </Card>
                                        <Card className="p-4 border-slate-105/60 bg-white dark:bg-slate-900">
                                            <p className="text-[10px] text-slate-445 uppercase font-semibold">Odometer mileage</p>
                                            <p className="font-bold text-sm text-slate-800 dark:text-white mt-1">{selectedVehicle.odometer.toLocaleString()} km</p>
                                        </Card>
                                    </div>

                                    {/* Financial Acq summary */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <Card className="p-4 bg-white dark:bg-slate-900 flex justify-between items-center">
                                            <div>
                                                <span className="text-[10px] text-slate-445 uppercase font-semibold">Acquisition Price</span>
                                                <p className="font-extrabold text-lg text-slate-900 dark:text-white mt-1">${selectedVehicle.acqCost.toLocaleString()}</p>
                                            </div>
                                            <span className="text-[11px] text-slate-400">Purchased: {selectedVehicle.purchaseDate}</span>
                                        </Card>

                                        <Card className="p-4 bg-white dark:bg-slate-900 flex justify-between items-center">
                                            <div>
                                                <span className="text-[10px] text-slate-445 uppercase font-semibold">Home Region</span>
                                                <p className="font-extrabold text-sm text-slate-850 dark:text-white mt-1">{selectedVehicle.region}</p>
                                            </div>
                                            <span className="text-[11px] text-slate-400">Status: {selectedVehicle.status}</span>
                                        </Card>
                                    </div>

                                    {/* Health checklists warnings */}
                                    <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex gap-3 text-xs">
                                        <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                                        <div>
                                            <p className="font-bold text-slate-800 dark:text-white">Active System Diagnostics OK</p>
                                            <p className="text-slate-500 mt-0.5">Tire pressure, telematics link, engine management logs, and fuel metering sensors are normal.</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tab 2: Trips */}
                            {detailTab === 'trips' && (
                                <div className="space-y-4">
                                    {vehicleTrips.length > 0 ? (
                                        vehicleTrips.map(trip => (
                                            <Card key={trip.id} className="p-4 bg-white dark:bg-slate-900 flex flex-col justify-between gap-3 text-xs">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-bold text-slate-800 dark:text-white">{trip.id}</span>
                                                    <span className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full border border-current ${trip.status === 'Completed' ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20' : 'text-indigo-650 bg-indigo-50 dark:bg-indigo-950/20'
                                                        }`}>{trip.status}</span>
                                                </div>
                                                <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-450 border-t border-b border-slate-100 dark:border-slate-800 py-2">
                                                    <p>Src: <strong>{trip.source}</strong></p>
                                                    <p>To: <strong>{trip.destination}</strong></p>
                                                    <p>Revenue: <strong className="text-emerald-605">${trip.expectedRevenue}</strong></p>
                                                    <p>Distance: <strong>{trip.distance} km</strong></p>
                                                </div>
                                                <p className="text-slate-450">Driver: <strong>{trip.driverName}</strong></p>
                                            </Card>
                                        ))
                                    ) : (
                                        <div className="p-8 text-center text-slate-450 text-xs">No trip history records reported.</div>
                                    )}
                                </div>
                            )}

                            {/* Tab 3: Maintenance */}
                            {detailTab === 'maintenance' && (
                                <div className="space-y-4">
                                    {vehicleMaintenance.length > 0 ? (
                                        vehicleMaintenance.map(main => (
                                            <Card key={main.id} className="p-4 bg-white dark:bg-slate-900 text-xs space-y-3">
                                                <div className="flex justify-between items-center">
                                                    <span className="font-bold text-slate-800 dark:text-white">{main.issue}</span>
                                                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${main.status === 'Completed' ? 'bg-emerald-100 text-emerald-805' : 'bg-amber-100 text-amber-805'
                                                        }`}>{main.status}</span>
                                                </div>
                                                <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                                                    <p>Mechanic: <strong>{main.mechanic}</strong></p>
                                                    <p>Cost: <strong className="text-slate-800 dark:text-slate-200">${main.estimatedCost}</strong></p>
                                                    <p>Due Date: <strong>{main.dueDate}</strong></p>
                                                </div>
                                            </Card>
                                        ))
                                    ) : (
                                        <div className="p-8 text-center text-slate-450 text-xs">No maintenance records logged.</div>
                                    )}
                                </div>
                            )}

                            {/* Tab 4: Expenses & Fuel logs */}
                            {detailTab === 'expenses' && (
                                <div className="space-y-6">
                                    {/* Fuel table logs */}
                                    <div className="space-y-2">
                                        <h4 className="text-xs font-bold text-slate-850 dark:text-slate-200">Fuel Top-up logs</h4>
                                        {vehicleFuel.length > 0 ? (
                                            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                                                <table className="w-full text-left text-xs border-collapse">
                                                    <thead>
                                                        <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
                                                            <th className="px-4 py-2">Date</th>
                                                            <th className="px-4 py-2">Liters</th>
                                                            <th className="px-4 py-2">Cost</th>
                                                            <th className="px-4 py-2">Efficiency</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {vehicleFuel.map(log => (
                                                            <tr key={log.id} className="border-b border-slate-100 dark:border-slate-800/80">
                                                                <td className="px-4 py-2 font-mono">{log.date}</td>
                                                                <td className="px-4 py-2">{log.liters} L</td>
                                                                <td className="px-4 py-2">${(log.liters * log.price).toFixed(2)}</td>
                                                                <td className="px-4 py-2">{log.mileage} km/L</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        ) : (
                                            <div className="p-4 text-center text-slate-450 text-xs">No fuel logs reporting.</div>
                                        )}
                                    </div>

                                    {/* Expenses */}
                                    <div className="space-y-2 animate-fade">
                                        <h4 className="text-xs font-bold text-slate-850 dark:text-slate-200">Operational Expenses</h4>
                                        {vehicleExpenses.length > 0 ? (
                                            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                                                <table className="w-full text-left text-xs border-collapse">
                                                    <thead>
                                                        <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
                                                            <th className="px-4 py-2">Category</th>
                                                            <th className="px-4 py-2">Date</th>
                                                            <th className="px-4 py-2">Spent</th>
                                                            <th className="px-4 py-2">Notes</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {vehicleExpenses.map(exp => (
                                                            <tr key={exp.id} className="border-b border-slate-100 dark:border-slate-800/80">
                                                                <td className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">{exp.type}</td>
                                                                <td className="px-4 py-2 font-mono">{exp.date}</td>
                                                                <td className="px-4 py-2 font-bold text-red-600">${exp.amount}</td>
                                                                <td className="px-4 py-2 text-slate-450 truncate max-w-[120px]">{exp.notes}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        ) : (
                                            <div className="p-4 text-center text-slate-450 text-xs">No specific opex log matches list.</div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Tab 5: Documents */}
                            {detailTab === 'documents' && (
                                <div className="space-y-4">
                                    {/* Insurance doc */}
                                    <Card className="p-4 bg-white dark:bg-slate-900 flex justify-between items-center text-xs">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded bg-indigo-50 text-primary dark:bg-slate-800">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 dark:text-white">Commercial Liability Insurance Certificate</p>
                                                <p className="text-[10px] text-slate-450 mt-0.5">Policy Ref: {selectedVehicle.documents?.insurance}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] text-slate-400">Expires:</span>
                                            <p className="font-semibold text-slate-800 dark:text-slate-205">{selectedVehicle.documents?.insuranceExpiry}</p>
                                        </div>
                                    </Card>

                                    {/* Fitness check */}
                                    <Card className="p-4 bg-white dark:bg-slate-900 flex justify-between items-center text-xs">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded bg-indigo-50 text-primary dark:bg-slate-800">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 dark:text-white">Commercial Road Fitness Certificate</p>
                                                <p className="text-[10px] text-slate-450 mt-0.5">Cert Ref: {selectedVehicle.documents?.fitnessCert}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] text-slate-400">Expires:</span>
                                            <p className="font-semibold text-slate-805 dark:text-slate-205">{selectedVehicle.documents?.fitnessExpiry}</p>
                                        </div>
                                    </Card>
                                </div>
                            )}

                        </div>
                    </div>
                )}
            </Drawer>

            {/* ---------------- ADD VEHICLE DIALOG MODAL ---------------- */}
            <Modal
                isOpen={isAddOpen}
                onClose={() => setIsAddOpen(false)}
                title="Register New Fleet Vehicle"
                size="xl"
            >
                <form onSubmit={handleAddSubmit} className="space-y-5 max-h-[50vh] sm:max-h-[70vh] overflow-y-auto pr-1">
                    {/* Base Data */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="Registration Number (Plate)"
                            id="regNumber"
                            placeholder="e.g. CA-3304-XX"
                            value={newVehicle.regNumber}
                            onChange={(e) => setNewVehicle(prev => ({ ...prev, regNumber: e.target.value }))}
                            error={formErrors.regNumber}
                            required
                        />
                        <Input
                            label="Vehicle Display Name"
                            id="name"
                            placeholder="e.g. Volvo Heavy Cruiser"
                            value={newVehicle.name}
                            onChange={(e) => setNewVehicle(prev => ({ ...prev, name: e.target.value }))}
                            error={formErrors.name}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="Model Specification"
                            id="model"
                            placeholder="e.g. FH16 Globetrotter"
                            value={newVehicle.model}
                            onChange={(e) => setNewVehicle(prev => ({ ...prev, model: e.target.value }))}
                            required
                        />
                        <div>
                            <label className="block text-xs font-semibold text-slate-800 dark:text-slate-350 mb-1.5 uppercase">Vehicle Type</label>
                            <select
                                value={newVehicle.type}
                                onChange={(e) => setNewVehicle(prev => ({ ...prev, type: e.target.value }))}
                                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-280 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white"
                            >
                                <option value="Heavy Truck">Heavy Truck</option>
                                <option value="Medium Box Truck">Medium Box Truck</option>
                                <option value="Electric Van">Electric Van</option>
                            </select>
                        </div>
                        <Input
                            label="Load Capacity (kg)"
                            id="capacity"
                            type="number"
                            placeholder="e.g. 24000"
                            value={newVehicle.capacity}
                            onChange={(e) => setNewVehicle(prev => ({ ...prev, capacity: e.target.value }))}
                            error={formErrors.capacity}
                            required
                        />
                    </div>

                    {/* Acq details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                        <Input
                            label="Acquisition Cost ($)"
                            id="acqCost"
                            type="number"
                            placeholder="120000"
                            value={newVehicle.acqCost}
                            onChange={(e) => setNewVehicle(prev => ({ ...prev, acqCost: e.target.value }))}
                            error={formErrors.acqCost}
                            required
                        />
                        <Input
                            label="Purchase Date"
                            id="purchaseDate"
                            type="date"
                            value={newVehicle.purchaseDate}
                            onChange={(e) => setNewVehicle(prev => ({ ...prev, purchaseDate: e.target.value }))}
                            required
                        />
                        <div>
                            <label className="block text-xs font-semibold text-slate-800 dark:text-slate-350 mb-1.5 uppercase">Fuel Type</label>
                            <select
                                value={newVehicle.fuelType}
                                onChange={(e) => setNewVehicle(prev => ({ ...prev, fuelType: e.target.value }))}
                                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-280 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white"
                            >
                                <option value="Diesel">Diesel</option>
                                <option value="Petrol">Petrol</option>
                                <option value="Electric">Electric</option>
                            </select>
                        </div>
                    </div>

                    {/* Odo & stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="Odometer (km)"
                            id="odometer"
                            type="number"
                            placeholder="e.g. 84000"
                            value={newVehicle.odometer}
                            onChange={(e) => setNewVehicle(prev => ({ ...prev, odometer: e.target.value }))}
                            error={formErrors.odometer}
                            required
                        />
                        <Input
                            label="Fuel Metrics (km/L)"
                            id="mileage"
                            type="number"
                            step="0.1"
                            placeholder="e.g. 3.5"
                            value={newVehicle.mileage}
                            onChange={(e) => setNewVehicle(prev => ({ ...prev, mileage: e.target.value }))}
                            error={formErrors.mileage}
                            required
                        />
                        <div>
                            <label className="block text-xs font-semibold text-slate-800 dark:text-slate-350 mb-1.5 uppercase">Oper. Region</label>
                            <select
                                value={newVehicle.region}
                                onChange={(e) => setNewVehicle(prev => ({ ...prev, region: e.target.value }))}
                                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-280 dark:border-slate-805 rounded-lg text-slate-900 dark:text-white"
                            >
                                <option value="Northeast">Northeast</option>
                                <option value="Southwest">Southwest</option>
                                <option value="West Coast">West Coast</option>
                                <option value="Southeast">Southeast</option>
                                <option value="Northwest">Northwest</option>
                            </select>
                        </div>
                    </div>

                    {/* Document details (Insurance, Fitness) */}
                    <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-4">
                        <h4 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wide">Document Compliance</h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                label="Insurance Reference Code"
                                id="insurance"
                                placeholder="INS-XXXX"
                                value={newVehicle.insurance}
                                onChange={(e) => setNewVehicle(prev => ({ ...prev, insurance: e.target.value }))}
                            />
                            <Input
                                label="Insurance Expiry Date"
                                id="insuranceExpiry"
                                type="date"
                                value={newVehicle.insuranceExpiry}
                                onChange={(e) => setNewVehicle(prev => ({ ...prev, insuranceExpiry: e.target.value }))}
                                error={formErrors.insuranceExpiry}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                label="Fitness Certificate Reference"
                                id="fitnessCert"
                                placeholder="FIT-XXXX"
                                value={newVehicle.fitnessCert}
                                onChange={(e) => setNewVehicle(prev => ({ ...prev, fitnessCert: e.target.value }))}
                            />
                            <Input
                                label="Fitness Expiry Date"
                                id="fitnessExpiry"
                                type="date"
                                value={newVehicle.fitnessExpiry}
                                onChange={(e) => setNewVehicle(prev => ({ ...prev, fitnessExpiry: e.target.value }))}
                                error={formErrors.fitnessExpiry}
                                required
                            />
                        </div>
                    </div>

                    {/* Action triggers */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                        <Button variant="secondary" size="md" onClick={() => setIsAddOpen(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" size="md" type="submit">
                            Register Asset
                        </Button>
                    </div>
                </form>
            </Modal>

        </div>
    );
}
