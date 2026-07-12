import React, { useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    LineChart, Line,
    PieChart, Pie, Cell
} from 'recharts';
import {
    Calendar,
    Download,
    FileText,
    TrendingUp,
    Activity,
    CheckCircle,
    Clock,
    Filter,
    BarChart2
} from 'lucide-react';
import { Button, Card, Badge } from '../components/ui/BaseComponents';

export default function Reports() {
    const [dateRange, setDateRange] = useState('30days');
    const [exporting, setExporting] = useState(null); // 'pdf', 'csv' or null

    // Chart 1: Trips and Dispatch frequency
    const tripsFrequencyData = [
        { name: 'Week 1', Scheduled: 12, Completed: 11, Cancelled: 1 },
        { name: 'Week 2', Scheduled: 18, Completed: 16, Cancelled: 0 },
        { name: 'Week 3', Scheduled: 15, Completed: 14, Cancelled: 1 },
        { name: 'Week 4', Scheduled: 22, Completed: 20, Cancelled: 2 }
    ];

    // Chart 2: CO2 Emissions and Mileage
    const co2EmissionsData = [
        { name: 'Mon', CO2: 240, Mileage: 1200 },
        { name: 'Tue', CO2: 290, Mileage: 1450 },
        { name: 'Wed', CO2: 310, Mileage: 1550 },
        { name: 'Thu', CO2: 220, Mileage: 1100 },
        { name: 'Fri', CO2: 360, Mileage: 1800 },
        { name: 'Sat', CO2: 180, Mileage: 900 },
        { name: 'Sun', CO2: 120, Mileage: 600 }
    ];

    // Chart 3: Financial distribution
    const expenseDistributionData = [
        { name: 'Fuel Costs', value: 4500, color: '#0EA5E9' },
        { name: 'Maintenance', value: 2800, color: '#6C4CF1' },
        { name: 'Tolls/Permits', value: 1200, color: '#10B981' },
        { name: 'Crew Payroll', value: 3900, color: '#F59E0B' }
    ];

    // Historical compilation list
    const reportDownloads = [
        { id: 'rep-092', title: 'Q2 Fleet Tonnage Diagnostics', date: '2026-07-01', size: '2.4 MB', type: 'PDF' },
        { id: 'rep-084', title: 'June Operational Expense Ledger', date: '2026-06-30', size: '840 KB', type: 'CSV' },
        { id: 'rep-077', title: 'Driver Safety & Telemetrics Audit', date: '2026-06-15', size: '1.8 MB', type: 'PDF' }
    ];

    const handleExport = (format) => {
        setExporting(format);
        setTimeout(() => {
            setExporting(null);
            alert(`Success: Report successfully consolidated and downloaded in ${format.toUpperCase()} format.`);
        }, 1500);
    };

    return (
        <div className="space-y-6">

            {/* Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics & Executive Reporting</h1>
                    <p className="text-sm text-slate-505 dark:text-slate-400 mt-1">
                        Consolidate fleet mileage, emissions indicators, and financial ledgers.
                    </p>
                </div>

                {/* Date Filter */}
                <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-805 p-1 rounded-lg">
                    {['7days', '30days', '90days'].map(range => (
                        <button
                            key={range}
                            onClick={() => setDateRange(range)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded cursor-pointer transition-all ${dateRange === range
                                    ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-white'
                                    : 'text-slate-400 hover:text-slate-700'
                                }`}
                        >
                            {range === '7days' ? 'Last 7 Days' : range === '30days' ? 'Last 30 Days' : 'Last 3 months'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Analytics Summary Widget Rows */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Chart 1: Tripping Frequency */}
                <Card className="p-5 bg-white dark:bg-slate-900 space-y-4">
                    <div>
                        <h3 className="font-extrabold text-xs text-slate-850 dark:text-white uppercase tracking-wider">Weekly Dispatch Success Rate</h3>
                        <p className="text-[10px] text-slate-450 mt-0.5">Ratio of scheduled dispatches versus successful completions.</p>
                    </div>

                    <div className="h-56">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={tripsFrequencyData}>
                                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-100 dark:stroke-slate-850" />
                                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(15, 23, 42, 0.95)',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: '#fff',
                                        fontSize: '11px'
                                    }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                                <Bar dataKey="Completed" fill="#6C4CF1" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Cancelled" fill="#EF4444" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Chart 2: CO2 Indices & Distance */}
                <Card className="p-5 bg-white dark:bg-slate-900 space-y-4">
                    <div>
                        <h3 className="font-extrabold text-xs text-slate-850 dark:text-white uppercase tracking-wider">Carbon Emissions telemetry</h3>
                        <p className="text-[10px] text-slate-450 mt-0.5">Estimated gross CO2 emissions (kg) against trip distances.</p>
                    </div>

                    <div className="h-56">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={co2EmissionsData}>
                                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-100 dark:stroke-slate-850" />
                                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(15, 23, 42, 0.95)',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: '#fff',
                                        fontSize: '11px'
                                    }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                                <Line type="monotone" dataKey="CO2" stroke="#EF4444" strokeWidth={2} dot={false} />
                                <Line type="monotone" dataKey="Mileage" stroke="#10B981" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Chart 3: Financial distribution */}
                <Card className="p-5 bg-white dark:bg-slate-900 space-y-4">
                    <div>
                        <h3 className="font-extrabold text-xs text-slate-850 dark:text-white uppercase tracking-wider">Operating Expenses ledger Breakdown</h3>
                        <p className="text-[10px] text-slate-450 mt-0.5">Summary of major expenditure lanes across current date ranges.</p>
                    </div>

                    <div className="h-56 flex flex-col items-center justify-center">
                        <div className="w-full h-36">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={expenseDistributionData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={45}
                                        outerRadius={60}
                                        paddingAngle={3}
                                        dataKey="value"
                                    >
                                        {expenseDistributionData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'rgba(15, 23, 42, 0.95)',
                                            border: 'none',
                                            borderRadius: '8px',
                                            color: '#fff',
                                            fontSize: '11px'
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Pie Legend list */}
                        <div className="grid grid-cols-2 gap-2 text-[10px] w-full px-2 mt-2">
                            {expenseDistributionData.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-400">
                                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                                    <span className="truncate">{item.name}: ${item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

            </div>

            {/* Report Compiler Actions & Compiled History */}
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Historical Compiled Ledgers</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

                {/* Compiler Form cards */}
                <Card className="p-5 bg-white dark:bg-slate-900 space-y-4 md:col-span-1">
                    <div>
                        <h3 className="font-extrabold text-xs text-slate-800 dark:text-white uppercase tracking-wider">Consolidate Operations Reports</h3>
                        <p className="text-[10px] text-slate-450 mt-0.5">Trigger server compilation of secure Excel/PDF packages.</p>
                    </div>

                    <div className="space-y-2.5">
                        <Button
                            variant="outline"
                            className="w-full flex items-center justify-between text-xs cursor-pointer font-bold"
                            disabled={exporting !== null}
                            onClick={() => handleExport('csv')}
                        >
                            <span>{exporting === 'csv' ? 'Consolidating Excel database...' : 'Compile CSV Ledger'}</span>
                            <Download className={`w-4 h-4 text-slate-400 ${exporting === 'csv' ? 'animate-spin' : ''}`} />
                        </Button>

                        <Button
                            variant="outline"
                            className="w-full flex items-center justify-between text-xs cursor-pointer font-bold"
                            disabled={exporting !== null}
                            onClick={() => handleExport('pdf')}
                        >
                            <span>{exporting === 'pdf' ? 'Rendering PDF pages...' : 'Compile Executive PDF summary'}</span>
                            <FileText className={`w-4 h-4 text-slate-400 ${exporting === 'pdf' ? 'animate-pulse' : ''}`} />
                        </Button>
                    </div>

                    <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-lg text-[10px] text-slate-500 leading-normal dark:bg-slate-950 dark:border-slate-850">
                        Reports compiled carry digital certificates validating CDL license compliances and GPS routing coordinates integrity.
                    </div>
                </Card>

                {/* Compiled history logs table */}
                <Card className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-xl overflow-hidden md:col-span-2 text-xs">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-205 dark:border-slate-850 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                                <th className="px-5 py-3">Report Name</th>
                                <th className="px-5 py-3">Creation Date</th>
                                <th className="px-5 py-3">Format</th>
                                <th className="px-5 py-3 text-right">Download</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                            {reportDownloads.map(rep => (
                                <tr key={rep.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                                    <td className="px-5 py-3.5">
                                        <span className="font-bold text-slate-800 dark:text-white">{rep.title}</span>
                                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{rep.id} • {rep.size}</p>
                                    </td>
                                    <td className="px-5 py-3.5 text-slate-500 font-medium">{rep.date}</td>
                                    <td className="px-5 py-3.5">
                                        <Badge variant={rep.type === 'PDF' ? 'danger' : 'success'} className="font-bold text-[9px]">{rep.type}</Badge>
                                    </td>
                                    <td className="px-5 py-3.5 text-right">
                                        <button className="p-1 rounded hover:bg-slate-105 dark:hover:bg-slate-800 text-slate-500 hover:text-primary transition-all cursor-pointer">
                                            <Download className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>

            </div>

        </div>
    );
}
