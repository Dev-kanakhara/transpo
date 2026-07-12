import React, { useState } from 'react';
import {
    Plus,
    MapPin,
    Truck,
    User,
    Scale,
    Compass,
    Calendar,
    AlertTriangle,
    CheckCircle2,
    Search,
    ArrowRight,
    TrendingUp,
    Map,
    X,
    FileText
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Badge, Input } from '../components/ui/BaseComponents';
import { Drawer, Modal } from '../components/ui/OverlaysAndTabs';

export default function Trips({
    trips = [],
    vehicles = [],
    drivers = [],
    onDispatchTrip,
    onSaveDraftTrip,
    onUpdateTripStatus
}) {
    const { user } = useAuth();

    // UI states
    const [selectedTrip, setSelectedTrip] = useState(null);
    const [isWizardOpen, setIsWizardOpen] = useState(false);
    const [wizardStep, setWizardStep] = useState(1);

    // Search filter
    const [searchQuery, setSearchQuery] = useState('');

    // ---------------- WIZARD FORM STATE ----------------
    const [wizardData, setWizardData] = useState({
        source: '',
        destination: '',
        vehicleId: '',
        driverId: '',
        cargoType: '',
        cargoWeight: '',
        distance: '',
        expectedRevenue: '',
        notes: ''
    });

    const [validationErrors, setValidationErrors] = useState([]);

    // Compute values
    const selectedVehicleObj = vehicles.find(v => v.id === wizardData.vehicleId);
    const selectedDriverObj = drivers.find(d => d.id === wizardData.driverId);

    // Estimated Fuel calculated automatically: distance (km) / vehicle mileage (km/L)
    const estimatedFuelVal = selectedVehicleObj && wizardData.distance
        ? Math.round(Number(wizardData.distance) / selectedVehicleObj.mileage)
        : 0;

    // Change tabs / search
    const filteredTrips = trips.filter(t =>
        t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.driverName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleNextStep = () => {
        if (wizardStep === 1) {
            if (!wizardData.source || !wizardData.destination) {
                alert('Please define both source and destination routes.');
                return;
            }
        }
        if (wizardStep === 2) {
            if (!wizardData.vehicleId) {
                alert('Please select a cargo vehicle.');
                return;
            }
        }
        if (wizardStep === 3) {
            if (!wizardData.driverId) {
                alert('Please assign a commercial driver.');
                return;
            }
        }
        if (wizardStep === 4) {
            if (!wizardData.cargoType || !wizardData.cargoWeight || !wizardData.distance || !wizardData.expectedRevenue) {
                alert('Please provide all load and metric cargo fields.');
                return;
            }

            // RUN BUSINESS VALIDATIONS
            const errors = [];
            const weight = Number(wizardData.cargoWeight);

            if (selectedVehicleObj && weight > selectedVehicleObj.capacity) {
                errors.push(`Vehicle Capacity Exceeded: Cargo weight (${weight.toLocaleString()} kg) exceeds the vehicle's safe limit (${selectedVehicleObj.capacity.toLocaleString()} kg).`);
            }
            if (selectedVehicleObj && ['On Trip', 'Maintenance', 'Retired'].includes(selectedVehicleObj.status)) {
                errors.push(`Vehicle Already Assigned: Selected asset ${selectedVehicleObj.name} is currently ${selectedVehicleObj.status}.`);
            }
            if (selectedDriverObj && ['On Trip', 'Suspended', 'Expired License'].includes(selectedDriverObj.status)) {
                errors.push(`Driver Not Eligible: Assigned operator ${selectedDriverObj.name} is currently ${selectedDriverObj.status}.`);
            }

            setValidationErrors(errors);
        }
        setWizardStep(prev => prev + 1);
    };

    const handlePrevStep = () => {
        setWizardStep(prev => prev - 1);
    };

    const resetWizard = () => {
        setIsWizardOpen(false);
        setWizardStep(1);
        setWizardData({
            source: '', destination: '', vehicleId: '', driverId: '',
            cargoType: '', cargoWeight: '', distance: '', expectedRevenue: '', notes: ''
        });
        setValidationErrors([]);
    };

    const handleCreateDispatch = (saveAsStatus) => {
        // saveAsStatus: 'Dispatched' or 'Draft'
        const newTripObj = {
            id: `t-${Math.floor(1000 + Math.random() * 9000)}`,
            source: wizardData.source,
            destination: wizardData.destination,
            vehicleId: wizardData.vehicleId,
            vehicleName: selectedVehicleObj ? `${selectedVehicleObj.name} (${selectedVehicleObj.regNumber})` : 'Unknown Vehicle',
            driverId: wizardData.driverId,
            driverName: selectedDriverObj ? selectedDriverObj.name : 'Unknown Driver',
            cargoType: wizardData.cargoType,
            cargoWeight: Number(wizardData.cargoWeight),
            distance: Number(wizardData.distance),
            expectedRevenue: Number(wizardData.expectedRevenue),
            estimatedFuel: estimatedFuelVal,
            fuelUsed: saveAsStatus === 'Dispatched' ? 0 : null,
            operationalCost: Math.round(Number(wizardData.distance) * 2.2), // Mock opex formula
            notes: wizardData.notes,
            status: saveAsStatus,
            timeline: [
                { status: 'Draft', time: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(), comment: 'Draft created via Planner Wizard' }
            ]
        };

        if (saveAsStatus === 'Dispatched') {
            newTripObj.timeline.push({
                status: 'Dispatched',
                time: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
                comment: 'Assigned crew checked out and route launched.'
            });
            onDispatchTrip(newTripObj);
        } else {
            onSaveDraftTrip(newTripObj);
        }
        resetWizard();
    };

    const getTimelineBadge = (status) => {
        switch (status) {
            case 'Draft': return 'neutral';
            case 'Assigned': return 'info';
            case 'Dispatched': return 'info';
            case 'On Route': return 'warning';
            case 'Completed': return 'success';
            case 'Cancelled': return 'danger';
            default: return 'neutral';
        }
    };

    return (
        <div className="space-y-6">

            {/* Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Route Planning & Dispatch</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Dispatch new freight jobs via optimizer wizard or review operational timeline routes.
                    </p>
                </div>

                <Button variant="primary" size="sm" onClick={() => setIsWizardOpen(true)}>
                    <Plus className="w-4.5 h-4.5" /> Dispatch Trip Wizard
                </Button>
            </div>

            {/* Trips Search Roster */}
            <Card className="p-4 flex gap-4 border-slate-205 dark:border-slate-800">
                <div className="relative max-w-sm w-full">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search Trip ID, driver or routes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-semibold"
                    />
                </div>
            </Card>

            {/* Listing Grid cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTrips.map(trip => (
                    <Card
                        key={trip.id}
                        className="p-5 flex flex-col justify-between hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group"
                        onClick={() => setSelectedTrip(trip)}
                    >
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-xs">
                                <span className="font-mono font-bold text-slate-900 dark:text-white">{trip.id}</span>
                                <Badge variant={getTimelineBadge(trip.status)}>{trip.status}</Badge>
                            </div>

                            {/* Source/Dest timeline block */}
                            <div className="space-y-3.5 relative pl-4 border-l border-slate-200 dark:border-slate-800 py-1">
                                <div className="absolute left-[-4.5px] top-1.5 w-2 h-2 rounded-full bg-indigo-500" />
                                <div className="absolute left-[-4.5px] bottom-1.5 w-2 h-2 rounded-full bg-emerald-500" />

                                <div>
                                    <p className="text-[10px] text-slate-450 uppercase font-semibold">Origin</p>
                                    <p className="font-bold text-xs text-slate-800 dark:text-slate-200 leading-tight">{trip.source.split(',')[0]} (Hub)</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-450 uppercase font-semibold">Destination</p>
                                    <p className="font-bold text-xs text-slate-800 dark:text-slate-200 leading-tight">{trip.destination.split(',')[0]}</p>
                                </div>
                            </div>

                            {/* Spec row */}
                            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                                <p className="text-slate-500 font-medium">Crew: <strong className="text-slate-800 dark:text-slate-200">{trip.driverName}</strong></p>
                                <p className="text-slate-500 font-medium">Cargo: <strong className="text-slate-700 dark:text-slate-300 font-semibold">{trip.cargoType}</strong></p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-xs pt-3 mt-4 border-t border-slate-100 dark:border-slate-800 text-slate-500">
                            <span>Distance: <strong>{trip.distance} km</strong></span>
                            <span className="font-bold text-emerald-600">${trip.expectedRevenue}</span>
                        </div>
                    </Card>
                ))}
            </div>

            {/* ---------------- WIZARD MODAL ---------------- */}
            <Modal
                isOpen={isWizardOpen}
                onClose={resetWizard}
                title={`Step ${wizardStep} of 5 – Setup Trip Dispatch`}
                size="xl"
            >
                <div className="space-y-6">

                    {/* Progress stepper line */}
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-4 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-100 dark:border-slate-850">
                        {[1, 2, 3, 4, 5].map(step => (
                            <React.Fragment key={step}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 border transition-all ${wizardStep === step ? 'bg-primary text-white border-primary shadow-md shadow-primary/20' :
                                        wizardStep > step ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-white text-slate-450 border-slate-200 dark:bg-slate-900 dark:border-slate-805'
                                    }`}>
                                    {wizardStep > step ? <CheckCircle2 className="w-5 h-5" /> : step}
                                </div>
                                {step < 5 && (
                                    <div className={`h-1 flex-1 hidden sm:block rounded ${wizardStep > step ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
                                        }`} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>

                    <div className="min-h-[30vh]">

                        {/* STEP 1: ROUTING */}
                        {wizardStep === 1 && (
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wide">Step 1: Set Origin & Destination</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Input
                                        label="Source Location"
                                        placeholder="e.g. Logistics Hub A, Dallas TX"
                                        value={wizardData.source}
                                        onChange={(e) => setWizardData(prev => ({ ...prev, source: e.target.value }))}
                                        required
                                    />
                                    <Input
                                        label="Destination Location"
                                        placeholder="e.g. Distribution Center C, Austin TX"
                                        value={wizardData.destination}
                                        onChange={(e) => setWizardData(prev => ({ ...prev, destination: e.target.value }))}
                                        required
                                    />
                                </div>

                                {/* Visual Map Vector Placeholder */}
                                <div className="h-44 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center text-slate-400 text-center relative overflow-hidden">
                                    <Map className="w-10 h-10 text-primary/50 mb-2 animate-bounce" style={{ animationDuration: '3s' }} />
                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Route Map Optimizer Link</p>
                                    <p className="text-[10px] text-slate-500 max-w-xs mt-0.5">Telemetry networks will render high-resolution topography routing once coords confirm.</p>
                                    {wizardData.source && wizardData.destination && (
                                        <div className="absolute bottom-2.5 px-3 py-1 bg-black/60 rounded text-[10px] text-white flex items-center gap-1.5">
                                            <MapPin className="w-3 h-3 text-red-500" />
                                            <span>{wizardData.source.substring(0, 10)}... <ArrowRight className="w-2.5 h-2.5 inline" /> {wizardData.destination.substring(0, 10)}...</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* STEP 2: VEHICLE */}
                        {wizardStep === 2 && (
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wide">Step 2: Assign Available Vehicle</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[30vh] overflow-y-auto pr-1">
                                    {vehicles.map(v => {
                                        const isAvailable = v.status === 'Available';
                                        const isSelected = wizardData.vehicleId === v.id;
                                        return (
                                            <button
                                                key={v.id}
                                                type="button"
                                                disabled={!isAvailable}
                                                onClick={() => setWizardData(prev => ({ ...prev, vehicleId: v.id }))}
                                                className={`flex items-center justify-between p-3 rounded-lg border text-left cursor-pointer transition-all ${isSelected ? 'ring-2 ring-primary border-primary bg-primary/[0.02]' :
                                                        isAvailable ? 'border-slate-200 dark:border-slate-800 bg-white hover:bg-slate-50 dark:bg-slate-900/50' :
                                                            'opacity-40 border-slate-200 bg-slate-100 hover:cursor-not-allowed dark:bg-slate-950 dark:border-slate-850'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <img src={v.image} alt={v.name} className="w-10 h-10 rounded object-cover" />
                                                    <div>
                                                        <p className="font-bold text-xs text-slate-850 dark:text-white leading-tight">{v.name}</p>
                                                        <p className="font-mono text-[10px] text-slate-400 mt-1">{v.regNumber}</p>
                                                        <span className="text-[10px] text-slate-500 font-semibold block mt-0.5">Capacity: {(v.capacity / 1000)} Tons</span>
                                                    </div>
                                                </div>
                                                <Badge variant={isAvailable ? 'success' : 'danger'}>{v.status}</Badge>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* STEP 3: CREW */}
                        {wizardStep === 3 && (
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wide">Step 3: Assign Available Driver</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[30vh] overflow-y-auto pr-1">
                                    {drivers.map(d => {
                                        const isAvailable = d.status === 'Available';
                                        const isSelected = wizardData.driverId === d.id;
                                        return (
                                            <button
                                                key={d.id}
                                                type="button"
                                                disabled={!isAvailable}
                                                onClick={() => setWizardData(prev => ({ ...prev, driverId: d.id }))}
                                                className={`flex items-center justify-between p-3 rounded-lg border text-left cursor-pointer transition-all ${isSelected ? 'ring-2 ring-primary border-primary bg-primary/[0.02]' :
                                                        isAvailable ? 'border-slate-200 dark:border-slate-800 bg-white hover:bg-slate-50 dark:bg-slate-950/40' :
                                                            'opacity-40 border-slate-200 bg-slate-100 hover:cursor-not-allowed dark:bg-slate-950'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <img src={d.photo} alt={d.name} className="w-10 h-10 rounded-full object-cover" />
                                                    <div>
                                                        <p className="font-bold text-xs text-slate-850 dark:text-white leading-tight">{d.name}</p>
                                                        <p className="text-[10px] text-slate-450 mt-1 flex items-center gap-1 font-semibold">
                                                            Safety Score: <span className={d.safetyScore >= 90 ? 'text-emerald-600' : 'text-amber-600'}>{d.safetyScore}</span>
                                                        </p>
                                                    </div>
                                                </div>
                                                <Badge variant={isAvailable ? 'success' : 'danger'}>{d.status}</Badge>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* STEP 4: CARGO DETAILS */}
                        {wizardStep === 4 && (
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wide">Step 4: Load & Logistics details</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Input
                                        label="Cargo classification type"
                                        placeholder="e.g. Retail goods / Electronics"
                                        value={wizardData.cargoType}
                                        onChange={(e) => setWizardData(prev => ({ ...prev, cargoType: e.target.value }))}
                                        required
                                    />
                                    <Input
                                        label="Tonnage weight (kg)"
                                        type="number"
                                        placeholder="e.g. 15000"
                                        value={wizardData.cargoWeight}
                                        onChange={(e) => setWizardData(prev => ({ ...prev, cargoWeight: e.target.value }))}
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                                    <Input
                                        label="Distance (km)"
                                        type="number"
                                        placeholder="350"
                                        value={wizardData.distance}
                                        onChange={(e) => setWizardData(prev => ({ ...prev, distance: e.target.value }))}
                                        required
                                    />
                                    <Input
                                        label="Expected Revenue ($)"
                                        type="number"
                                        placeholder="2500"
                                        value={wizardData.expectedRevenue}
                                        onChange={(e) => setWizardData(prev => ({ ...prev, expectedRevenue: e.target.value }))}
                                        required
                                    />

                                    {/* Read-only predicted fuel */}
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-800 dark:text-slate-350 mb-1.5 uppercase">Estimated Fuel Required</label>
                                        <div className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500 font-bold">
                                            {estimatedFuelVal > 0 ? `${estimatedFuelVal} Liters` : '---'}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-xs font-semibold text-slate-800 dark:text-slate-350 uppercase">Safety & Driver instructions</label>
                                    <textarea
                                        rows="2"
                                        placeholder="Provide routing warning details..."
                                        value={wizardData.notes}
                                        onChange={(e) => setWizardData(prev => ({ ...prev, notes: e.target.value }))}
                                        className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-280 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                </div>
                            </div>
                        )}

                        {/* STEP 5: REVIEW / BUSINESS VALIDATIONS */}
                        {wizardStep === 5 && (
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wide">Step 5: Compliance Review</h3>

                                {/* Error Display board */}
                                {validationErrors.length > 0 ? (
                                    <div className="space-y-2.5">
                                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs flex gap-2.5 text-danger font-medium dark:bg-red-950/20 dark:border-red-900/40 dark:text-red-400">
                                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 animate-bounce" />
                                            <div>
                                                <p className="font-bold uppercase tracking-wider text-[10px] leading-none mb-1">Compliance Dispatch Blocked</p>
                                                {validationErrors.map((msg, idx) => <p key={idx} className="mt-1 leading-normal">• {msg}</p>)}
                                            </div>
                                        </div>
                                        <p className="text-[10px] text-slate-500">Dispatch permission is locked because load assets exceed maximum security parameters.</p>
                                    </div>
                                ) : (
                                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs flex gap-2.5 text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900/40 dark:text-emerald-400 font-semibold">
                                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                                        <div>
                                            <p className="text-[10px] uppercase font-bold tracking-wider leading-none mb-1">Telemetry Diagnostics Passed</p>
                                            <p>All values meet standard transport safety parameters. Dispatch is authorized.</p>
                                        </div>
                                    </div>
                                )}

                                {/* Grid Review specs */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border border-slate-200 dark:border-slate-805 p-4 rounded-xl text-xs bg-white dark:bg-slate-900 mt-2">
                                    <div className="space-y-2.5">
                                        <p>Origin: <strong>{wizardData.source}</strong></p>
                                        <p>Dest: <strong>{wizardData.destination}</strong></p>
                                        <p>Assigned Vehicle: <strong className="text-primary">{selectedVehicleObj?.name}</strong></p>
                                        <p>Operator: <strong className="text-primary">{selectedDriverObj?.name}</strong></p>
                                    </div>
                                    <div className="space-y-2.5">
                                        <p>Cargo load Type: <strong>{wizardData.cargoType}</strong></p>
                                        <p>Weight: <strong>{Number(wizardData.cargoWeight).toLocaleString()} kg / Capacity: {selectedVehicleObj?.capacity.toLocaleString()} kg</strong></p>
                                        <p>Distance: <strong>{wizardData.distance} km</strong></p>
                                        <p>Predicted Expense: <strong>${Math.round(wizardData.distance * 2.2).toLocaleString()}</strong></p>
                                        <p>Expected Revenue: <strong className="text-emerald-600">${Number(wizardData.expectedRevenue).toLocaleString()}</strong></p>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Action Footer Button rows */}
                    <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-4 mt-6">
                        <Button
                            variant="secondary"
                            size="md"
                            onClick={resetWizard}
                        >
                            Cancel
                        </Button>

                        <div className="flex gap-2">
                            {wizardStep > 1 && (
                                <Button variant="secondary" size="md" onClick={handlePrevStep}>
                                    Back
                                </Button>
                            )}

                            {wizardStep < 5 ? (
                                <Button variant="primary" size="md" onClick={handleNextStep}>
                                    Next
                                </Button>
                            ) : (
                                <>
                                    <Button
                                        variant="secondary"
                                        size="md"
                                        onClick={() => handleCreateDispatch('Draft')}
                                    >
                                        Save Draft
                                    </Button>
                                    <Button
                                        variant="primary"
                                        size="md"
                                        onClick={() => handleCreateDispatch('Dispatched')}
                                        disabled={validationErrors.length > 0}
                                    >
                                        Dispatch Trip
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>

                </div>
            </Modal>

            {/* ---------------- TRIP DETAILS DRAWER ---------------- */}
            <Drawer
                isOpen={!!selectedTrip}
                onClose={() => setSelectedTrip(null)}
                title={selectedTrip?.id ? `Trip Details - ${selectedTrip.id}` : 'Trip Information'}
                size="lg"
            >
                {selectedTrip && (
                    <div className="flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/50">
                        {/* Header info */}
                        <div className="p-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{selectedTrip.id}</h3>
                                    <p className="text-xs text-slate-505 dark:text-slate-400 mt-1">{selectedTrip.cargoType} load</p>
                                </div>
                                <Badge variant={getTimelineBadge(selectedTrip.status)}>{selectedTrip.status}</Badge>
                            </div>

                            {/* Status updating action row (Dispatchers & Managers only) */}
                            {['Dispatched', 'On Route', 'Assigned'].includes(selectedTrip.status) && (
                                <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                                    {selectedTrip.status === 'Assigned' && (
                                        <Button variant="primary" size="sm" onClick={() => {
                                            onUpdateTripStatus(selectedTrip.id, 'Dispatched', 'Trip departures updated.');
                                            setSelectedTrip(prev => ({ ...prev, status: 'Dispatched' }));
                                        }}>Dispatch</Button>
                                    )}
                                    {selectedTrip.status === 'Dispatched' && (
                                        <Button variant="warning" size="sm" onClick={() => {
                                            onUpdateTripStatus(selectedTrip.id, 'On Route', 'Operator entered Expressway route.');
                                            setSelectedTrip(prev => ({ ...prev, status: 'On Route' }));
                                        }}>Mark On Route</Button>
                                    )}
                                    {selectedTrip.status === 'On Route' && (
                                        <Button variant="success" size="sm" onClick={() => {
                                            onUpdateTripStatus(selectedTrip.id, 'Completed', 'Delivered at destination hub.');
                                            setSelectedTrip(prev => ({ ...prev, status: 'Completed' }));
                                        }}>Complete Trip</Button>
                                    )}
                                    {selectedTrip.status !== 'Completed' && (
                                        <Button variant="danger" size="sm" onClick={() => {
                                            onUpdateTripStatus(selectedTrip.id, 'Cancelled', 'Job cancelled by dispatch desk.');
                                            setSelectedTrip(prev => ({ ...prev, status: 'Cancelled' }));
                                        }}>Cancel dispatch</Button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Scrollable details */}
                        <div className="p-6 space-y-6 flex-1 overflow-y-auto max-h-[60vh]">

                            {/* Core metrics row */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <Card className="p-4 bg-white dark:bg-slate-900">
                                    <span className="text-[10px] text-slate-450 uppercase font-semibold">Cargo Weight</span>
                                    <p className="font-extrabold text-sm text-slate-800 dark:text-white mt-1">{(selectedTrip.cargoWeight / 1000).toFixed(1)} Tons</p>
                                </Card>
                                <Card className="p-4 bg-white dark:bg-slate-900">
                                    <span className="text-[10px] text-slate-450 uppercase font-semibold">Trip Distance</span>
                                    <p className="font-extrabold text-sm text-slate-800 dark:text-white mt-1">{selectedTrip.distance} km</p>
                                </Card>
                                <Card className="p-4 bg-white dark:bg-slate-900">
                                    <span className="text-[10px] text-slate-445 uppercase font-semibold">Fuel Used</span>
                                    <p className="font-extrabold text-sm text-slate-800 dark:text-white mt-1">{selectedTrip.fuelUsed ? `${selectedTrip.fuelUsed} L` : `${selectedTrip.estimatedFuel} L (Est)`}</p>
                                </Card>
                                <Card className="p-4 bg-white dark:bg-slate-900">
                                    <span className="text-[10px] text-slate-445 uppercase font-semibold">Expected Profit</span>
                                    <p className="font-extrabold text-sm text-emerald-600 mt-1">${(selectedTrip.expectedRevenue - selectedTrip.operationalCost).toLocaleString()}</p>
                                </Card>
                            </div>

                            {/* Assignment details cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Card className="p-4 bg-white dark:bg-slate-900 flex items-center gap-3.5">
                                    <div className="p-2 rounded bg-indigo-50 border border-indigo-100 dark:bg-slate-805 text-primary">
                                        <Truck className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-slate-450 uppercase font-semibold">Assigned Asset</span>
                                        <p className="font-bold text-xs text-slate-700 dark:text-slate-205 mt-0.5">{selectedTrip.vehicleName}</p>
                                    </div>
                                </Card>

                                <Card className="p-4 bg-white dark:bg-slate-900 flex items-center gap-3.5">
                                    <div className="p-2 rounded bg-blue-50 border border-blue-100 dark:bg-slate-805 text-blue-603 animate-pulse">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-slate-445 uppercase font-semibold">Primary Operator</span>
                                        <p className="font-bold text-xs text-slate-700 dark:text-slate-205 mt-0.5">{selectedTrip.driverName}</p>
                                    </div>
                                </Card>
                            </div>

                            {/* Steps timeline log */}
                            <div className="space-y-3.5">
                                <h4 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">Trip Event Log Terminal</h4>

                                <div className="relative pl-5 border-l border-slate-200 dark:border-slate-805 space-y-5 py-2">
                                    {selectedTrip.timeline && selectedTrip.timeline.map((event, idx) => (
                                        <div key={idx} className="relative text-xs leading-normal">
                                            {/* Node point */}
                                            <div className="absolute left-[-25.5px] top-0.5 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-primary" />
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-slate-500">
                                                <span className="font-bold text-slate-750 dark:text-slate-208 uppercase tracking-wide text-[10px]">{event.status}</span>
                                                <span className="text-[10px] text-slate-450">{event.time}</span>
                                            </div>
                                            <p className="text-slate-505 dark:text-slate-400 mt-1 font-medium">{event.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Operator safety guidelines */}
                            {selectedTrip.notes && (
                                <div className="p-4 bg-amber-50/50 border border-amber-250 dark:bg-slate-905 dark:border-amber-955 rounded-xl text-xs space-y-1">
                                    <span className="font-bold text-amber-705">Logistics Remarks:</span>
                                    <p className="text-slate-655 dark:text-slate-400 leading-normal">{selectedTrip.notes}</p>
                                </div>
                            )}

                        </div>
                    </div>
                )}
            </Drawer>

        </div>
    );
}
