export const MOCK_VEHICLES = [
    {
        id: 'v1',
        name: 'Volvo FH16 Heavy Hauler',
        regNumber: 'CA-9823-TX',
        model: 'FH16 Globetrotter',
        type: 'Heavy Truck',
        capacity: 25000, // in kg
        acqCost: 145000,
        purchaseDate: '2024-03-15',
        fuelType: 'Diesel',
        odometer: 48200,
        fuelLevel: 82, // percentage
        mileage: 3.2, // km/L
        status: 'Available', // 'Available', 'On Trip', 'Maintenance', 'Retired'
        image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600',
        region: 'Northeast',
        currentDriver: null,
        documents: {
            insurance: 'INS-992381-A',
            insuranceExpiry: '2027-03-14',
            fitnessCert: 'FIT-2283-B',
            fitnessExpiry: '2026-09-15'
        }
    },
    {
        id: 'v2',
        name: 'Scania R500 Cargo Cruiser',
        regNumber: 'TX-4402-FL',
        model: 'R500 V8',
        type: 'Heavy Truck',
        capacity: 22000,
        acqCost: 138000,
        purchaseDate: '2023-11-20',
        fuelType: 'Diesel',
        odometer: 112450,
        fuelLevel: 45,
        mileage: 3.4,
        status: 'On Trip',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600',
        region: 'Southwest',
        currentDriver: 'Robert Chen',
        documents: {
            insurance: 'INS-440289-F',
            insuranceExpiry: '2026-11-19',
            fitnessCert: 'FIT-4492-C',
            fitnessExpiry: '2026-11-20'
        }
    },
    {
        id: 'v3',
        name: 'Isuzu NPR Delivery Van',
        regNumber: 'NY-8831-NY',
        model: 'NPR HD',
        type: 'Medium Box Truck',
        capacity: 8000,
        acqCost: 52000,
        purchaseDate: '2024-01-10',
        fuelType: 'Diesel',
        odometer: 22800,
        fuelLevel: 15,
        mileage: 5.5,
        status: 'Maintenance',
        image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?w=600',
        region: 'Northeast',
        currentDriver: null,
        documents: {
            insurance: 'INS-883190-N',
            insuranceExpiry: '2026-01-09',
            fitnessCert: 'FIT-8831-D',
            fitnessExpiry: '2026-07-28' // Near expiry!
        }
    },
    {
        id: 'v4',
        name: 'Ford Transit Connect E-Van',
        regNumber: 'CA-1029-SF',
        model: 'Transit E-Connect',
        type: 'Electric Van',
        capacity: 1500,
        acqCost: 45000,
        purchaseDate: '2024-05-01',
        fuelType: 'Electric',
        odometer: 8400,
        fuelLevel: 98,
        mileage: 6.8, // equivalent km/kWh or Wh/km relative
        status: 'Available',
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600',
        region: 'West Coast',
        currentDriver: null,
        documents: {
            insurance: 'INS-102933-E',
            insuranceExpiry: '2027-04-30',
            fitnessCert: 'FIT-1029-E',
            fitnessExpiry: '2027-05-01'
        }
    },
    {
        id: 'v5',
        name: 'Mercedes-Benz Actros 2645',
        regNumber: 'GA-9912-ATL',
        model: 'Actros 2645',
        type: 'Heavy Truck',
        capacity: 26000,
        acqCost: 152000,
        purchaseDate: '2022-09-18',
        fuelType: 'Diesel',
        odometer: 285400,
        fuelLevel: 60,
        mileage: 3.1,
        status: 'Retired',
        image: 'https://images.unsplash.com/photo-1516576885665-3cc6822c9e78?w=600',
        region: 'Southeast',
        currentDriver: null,
        documents: {
            insurance: 'INS-991209-R',
            insuranceExpiry: '2025-09-17', // Expired
            fitnessCert: 'FIT-9912-R',
            fitnessExpiry: '2025-09-18'
        }
    },
    {
        id: 'v6',
        name: 'Freightliner Cascadia 126',
        regNumber: 'WA-7729-SEA',
        model: 'Cascadia Aero',
        type: 'Heavy Truck',
        capacity: 24000,
        acqCost: 142000,
        purchaseDate: '2023-04-05',
        fuelType: 'Diesel',
        odometer: 94500,
        fuelLevel: 75,
        mileage: 3.3,
        status: 'Available',
        image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600',
        region: 'Northwest',
        currentDriver: null,
        documents: {
            insurance: 'INS-772944-W',
            insuranceExpiry: '2026-04-04',
            fitnessCert: 'FIT-7729-A',
            fitnessExpiry: '2026-04-05'
        }
    }
];

export const MOCK_DRIVERS = [
    {
        id: 'd1',
        name: 'Robert Chen',
        photo: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150',
        licenseNumber: 'DL-CA993081',
        licenseCategory: 'Class A CDL',
        expiryDate: '2027-08-12',
        safetyScore: 94, // Out of 100
        tripsCompleted: 142,
        contact: '+1 (555) 302-9988',
        status: 'On Trip', // 'Available', 'On Trip', 'Suspended', 'Off Duty', 'Expired License'
        email: 'robert.chen@transitops.com'
    },
    {
        id: 'd2',
        name: 'Marcus Vance',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        licenseNumber: 'DL-TX884910',
        licenseCategory: 'Class A CDL',
        expiryDate: '2026-10-30',
        safetyScore: 98,
        tripsCompleted: 89,
        contact: '+1 (555) 773-4019',
        status: 'Available',
        email: 'marcus.v@transitops.com'
    },
    {
        id: 'd3',
        name: 'Billy Graham',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        licenseNumber: 'DL-NY773910',
        licenseCategory: 'Class B CDL',
        expiryDate: '2023-05-14', // Expired!
        safetyScore: 82,
        tripsCompleted: 215,
        contact: '+1 (555) 881-2290',
        status: 'Expired License',
        email: 'billy.g@transitops.com'
    },
    {
        id: 'd4',
        name: 'Carlos Mendez',
        photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
        licenseNumber: 'DL-FL339487',
        licenseCategory: 'Class A CDL',
        expiryDate: '2028-01-20',
        safetyScore: 71, // Suspended criteria if score falls too low, or safety incidents
        tripsCompleted: 54,
        contact: '+1 (555) 449-0192',
        status: 'Suspended', // Suspended due to safety score drop
        email: 'carlos.m@transitops.com'
    },
    {
        id: 'd5',
        name: 'Amara Okafor',
        photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
        licenseNumber: 'DL-GA112964',
        licenseCategory: 'Class A CDL',
        expiryDate: '2027-11-04',
        safetyScore: 96,
        tripsCompleted: 110,
        contact: '+1 (555) 993-2283',
        status: 'Available',
        email: 'amara.o@transitops.com'
    },
    {
        id: 'd6',
        name: 'Devin Larson',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        licenseNumber: 'DL-WA998312',
        licenseCategory: 'Class B CDL',
        expiryDate: '2026-12-15',
        safetyScore: 88,
        tripsCompleted: 67,
        contact: '+1 (555) 601-3091',
        status: 'Off Duty',
        email: 'devin.l@transitops.com'
    }
];

export const MOCK_TRIPS = [
    {
        id: 't-1001',
        source: 'Logistics Hub A, Dallas TX',
        destination: 'Distribution Center C, Austin TX',
        vehicleId: 'v2',
        vehicleName: 'Scania R500 Cargo Cruiser (TX-4402-FL)',
        driverId: 'd1',
        driverName: 'Robert Chen',
        cargoType: 'Retail Goods / Pallets',
        cargoWeight: 18500, // in kg. Validation passes (18500 < 22000)
        distance: 310, // km
        fuelUsed: 91, // Liters
        expectedRevenue: 2400,
        estimatedFuel: 95, // Liters
        operationalCost: 820, // Driver fee, toll, wear
        notes: 'Fragile retail inventory. Drive carefully through Expressway 35.',
        status: 'On Route', // 'Draft', 'Assigned', 'Dispatched', 'On Route', 'Completed', 'Cancelled'
        timeline: [
            { status: 'Draft', time: '2026-07-11 08:30 AM', comment: 'Trip draft created by dispatcher' },
            { status: 'Assigned', time: '2026-07-11 10:00 AM', comment: 'Vehicle TX-4402-FL and Driver Robert Chen assigned' },
            { status: 'Dispatched', time: '2026-07-12 06:00 AM', comment: 'Security check cleared and gated out' },
            { status: 'On Route', time: '2026-07-12 08:15 AM', comment: 'Passed Waco Toll checkpoint, normal speed' }
        ]
    },
    {
        id: 't-1002',
        source: 'Seaport Container Yard, Houston TX',
        destination: 'Regional Warehouse 4, Fort Worth TX',
        vehicleId: 'v1',
        vehicleName: 'Volvo FH16 Heavy Hauler (CA-9823-TX)',
        driverId: 'd2',
        driverName: 'Marcus Vance',
        cargoType: 'Industrial Metal Pipes',
        cargoWeight: 24000,
        distance: 430,
        fuelUsed: 135,
        expectedRevenue: 3800,
        estimatedFuel: 134,
        operationalCost: 1100,
        notes: 'Permit secured for heavy freight. Standard safety speed required.',
        status: 'Completed',
        timeline: [
            { status: 'Draft', time: '2026-07-09 11:00 AM', comment: 'Heavy cargo shipment scheduled' },
            { status: 'Assigned', time: '2026-07-09 02:00 PM', comment: 'Volvo FH16 assigned' },
            { status: 'Dispatched', time: '2026-07-10 05:30 AM', comment: 'Departed Houston Seaport Yard' },
            { status: 'On Route', time: '2026-07-10 09:30 AM', comment: 'Fuel top-up at Huntsville. Normal operation' },
            { status: 'Completed', time: '2026-07-10 03:45 PM', comment: 'Cargo offloaded at Fort Worth. Unloading verified' }
        ]
    },
    {
        id: 't-1003',
        source: 'Pharma Depo, Jersey City NJ',
        destination: 'Metro Hospital Central, Boston MA',
        vehicleId: 'v3',
        vehicleName: 'Isuzu NPR Delivery Van (NY-8831-NY)',
        driverId: 'd6',
        driverName: 'Devin Larson',
        cargoType: 'Temperature-Controlled Medicine',
        cargoWeight: 4500,
        distance: 360,
        fuelUsed: 65,
        expectedRevenue: 1900,
        estimatedFuel: 65,
        operationalCost: 550,
        notes: 'Reefer thermostat must be calibrated at 4°C throughout the trip.',
        status: 'Draft',
        timeline: [
            { status: 'Draft', time: '2026-07-12 08:30 AM', comment: 'Urgent medical inventory dispatch loaded' }
        ]
    }
];

export const MOCK_MAINTENANCE_CARDS = [
    {
        id: 'm1',
        vehicleId: 'v3',
        vehicleName: 'Isuzu NPR Delivery Van (NY-8831-NY)',
        issue: 'Brake Pad Replacement & Rotor Grinding Noise',
        priority: 'High', // 'High', 'Medium', 'Low'
        mechanic: 'Swift Garage & Co.',
        estimatedCost: 850,
        spentCost: 0,
        dueDate: '2026-07-14',
        status: 'In Progress', // 'Scheduled', 'In Progress', 'Completed'
        notes: 'Brake squeaking reported by driver. Inspect front and rear callipers.',
        timeline: [
            { status: 'Scheduled', date: '2026-07-11', comment: 'Scheduled on driver warning report' },
            { status: 'In Progress', date: '2026-07-12', comment: 'Vehicle arrived at shop. Disassembly started' }
        ],
        parts: [
            { name: 'Front Ceramic Brake Pads', qty: 2, cost: 180 },
            { name: 'Brake Rotors', qty: 2, cost: 220 },
            { name: 'Dot 4 Brake Fluid', qty: 1, cost: 25 },
            { name: 'Labor Fee', qty: 1, cost: 425 }
        ]
    },
    {
        id: 'm2',
        vehicleId: 'v6',
        vehicleName: 'Freightliner Cascadia 126 (WA-7729-SEA)',
        issue: '100k Mile Engine Lubrication Service & Oil Change',
        priority: 'Medium',
        mechanic: 'Apex Fleet Care',
        estimatedCost: 650,
        spentCost: 650,
        dueDate: '2026-07-10',
        status: 'Completed',
        notes: 'Standard mileage oil checkup. All filters replaced (fuel, air, cabin).',
        timeline: [
            { status: 'Scheduled', date: '2026-07-08', comment: 'Routine scheduling alarm triggered' },
            { status: 'In Progress', date: '2026-07-10 08:00 AM', comment: 'Initiated drain' },
            { status: 'Completed', date: '2026-07-10 12:30 PM', comment: 'Service completed, checklist marked ok' }
        ],
        parts: [
            { name: 'Heavy Duty 15W-40 Synthetic Oil', qty: 1, cost: 280 },
            { name: 'Fuel and Oil Filter kit', qty: 1, cost: 120 },
            { name: 'Labor Fee', qty: 1, cost: 250 }
        ]
    },
    {
        id: 'm3',
        vehicleId: 'v1',
        vehicleName: 'Volvo FH16 Heavy Hauler (CA-9823-TX)',
        issue: 'Right Rear Tyre Pressure Sensor & Tread Inspection',
        priority: 'Low',
        mechanic: 'West-End Truck Wheels',
        estimatedCost: 320,
        spentCost: 0,
        dueDate: '2026-07-18',
        status: 'Scheduled',
        notes: 'Intermittent TPMS warning on panel. Tread depth is 5mm, need decision on retread.',
        timeline: [
            { status: 'Scheduled', date: '2026-07-12', comment: 'Sensor alarm reported' }
        ],
        parts: [
            { name: 'TPMS Valve Stem Sensor v2', qty: 1, cost: 110 },
            { name: 'Labor & Alignment', qty: 1, cost: 210 }
        ]
    }
];

export const MOCK_FUEL_LOGS = [
    { id: 'f-1', vehicleId: 'v2', regNumber: 'TX-4402-FL', date: '2026-07-11', liters: 120, price: 1.45, mileage: 3.4 },
    { id: 'f-2', vehicleId: 'v1', regNumber: 'CA-9823-TX', date: '2026-07-10', liters: 240, price: 1.52, mileage: 3.2 },
    { id: 'f-3', vehicleId: 'v3', regNumber: 'NY-8831-NY', date: '2026-07-09', liters: 50, price: 1.48, mileage: 5.4 },
    { id: 'f-4', vehicleId: 'v2', regNumber: 'TX-4402-FL', date: '2026-07-07', liters: 110, price: 1.42, mileage: 3.3 },
    { id: 'f-5', vehicleId: 'v6', regNumber: 'WA-7729-SEA', date: '2026-07-06', liters: 180, price: 1.39, mileage: 3.5 }
];

export const MOCK_EXPENSES = [
    { id: 'e-1', type: 'Maintenance', category: 'Repairs', amount: 650, vehicleId: 'v6', date: '2026-07-10', notes: 'Engine service' },
    { id: 'e-2', type: 'Toll', category: 'Trips', amount: 154, vehicleId: 'v2', date: '2026-07-11', notes: 'Dallas-Austin Expressway tollway' },
    { id: 'e-3', type: 'Insurance', category: 'Fixed', amount: 2400, vehicleId: 'v1', date: '2026-07-01', notes: 'Semi-annual liability premium renewal' },
    { id: 'e-4', type: 'Tyres', category: 'Repairs', amount: 1200, vehicleId: 'v3', date: '2026-06-25', notes: 'Rear steering pair replaced' },
    { id: 'e-5', type: 'Cleaning', category: 'Operational', amount: 80, vehicleId: 'v4', date: '2026-07-08', notes: 'High-pressure wash & sanitation' },
];

export const NOTIFICATIONS = [
    { id: 'n1', type: 'License Expiring', text: 'Driver Billy Graham has an expired commercial driver license (EXPIRED: 2023-05-14).', isRead: false, time: '2 mins ago', severity: 'danger' },
    { id: 'n2', type: 'Vehicle Due Maintenance', text: 'Volvo FH16 (CA-9823-TX) is exceeding maintenance interval mileage by 1,200 km.', isRead: false, time: '1 hour ago', severity: 'warning' },
    { id: 'n3', type: 'Trip Completed', text: 'Trip t-1002 from Houston Seaport to Fort Worth has been marked COMPLETED.', isRead: true, time: '3 hours ago', severity: 'success' },
    { id: 'n4', type: 'High Fuel Consumption', text: 'Isuzu NPR (NY-8831-NY) fuel efficiency dropped to 4.1 km/L on recent logs (Avg is 5.5).', isRead: false, time: '5 hours ago', severity: 'warning' },
    { id: 'n5', type: 'Driver Suspended', text: 'Carlos Mendez status updated to SUSPENDED. Action needed to clear dispatch queues.', isRead: true, time: '2 days ago', severity: 'danger' }
];

export const REPORT_ANALYTICS = {
    fleetUtilization: [
        { name: 'Mon', percentage: 78 },
        { name: 'Tue', percentage: 82 },
        { name: 'Wed', percentage: 89 },
        { name: 'Thu', percentage: 85 },
        { name: 'Fri', percentage: 92 },
        { name: 'Sat', percentage: 65 },
        { name: 'Sun', percentage: 48 },
    ],
    monthlyTrips: [
        { name: 'Feb', trips: 140, completed: 135 },
        { name: 'Mar', trips: 165, completed: 160 },
        { name: 'Apr', trips: 180, completed: 172 },
        { name: 'May', trips: 210, completed: 198 },
        { name: 'Jun', trips: 245, completed: 238 },
        { name: 'Jul', trips: 280, completed: 265 },
    ],
    fuelConsumptionTrend: [
        { month: 'Feb', fuelCost: 18500, operCost: 29000 },
        { month: 'Mar', fuelCost: 20100, operCost: 31200 },
        { month: 'Apr', fuelCost: 22400, operCost: 33400 },
        { month: 'May', fuelCost: 28900, operCost: 41000 },
        { month: 'Jun', fuelCost: 34100, operCost: 49800 },
        { month: 'Jul', fuelCost: 38200, operCost: 52400 },
    ],
    vehicleROI: [
        { id: 'v1', name: 'Volvo FH16', revenue: 47200, expenses: 19800 },
        { id: 'v2', name: 'Scania R500', revenue: 39500, expenses: 14200 },
        { id: 'v3', name: 'Isuzu NPR', revenue: 21800, expenses: 9500 },
        { id: 'v4', name: 'Ford Transit', revenue: 14500, expenses: 4300 },
        { id: 'v6', name: 'Freightliner', revenue: 31000, expenses: 12500 }
    ],
    expenseBreakdown: [
        { name: 'Fuel', value: 38200, color: '#6C4CF1' },
        { name: 'Maintenance', value: 12850, color: '#10B981' },
        { name: 'Insurance & Taxes', value: 6800, color: '#7C3AED' },
        { name: 'Tolls & Driver Allow.', value: 9200, color: '#F59E0B' },
        { name: 'Rentals & Utilities', value: 3500, color: '#EF4444' }
    ]
};
