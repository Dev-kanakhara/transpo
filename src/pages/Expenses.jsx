import React, { useState } from 'react';
import {
    Plus,
    Search,
    DollarSign,
    Filter,
    Trash2,
    TrendingUp,
    AlertCircle,
    Truck,
    Droplet,
    Settings,
    CreditCard
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Badge, Input } from '../components/ui/BaseComponents';
import { Modal } from '../components/ui/OverlaysAndTabs';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Expenses({
    expenses = [],
    vehicles = [],
    onAddExpense
}) {
    const { user } = useAuth();

    // UI states
    const [filterType, setFilterType] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // New expense form
    const [formData, setFormData] = useState({
        vehicleId: '',
        type: 'Fuel',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        notes: ''
    });

    const [formError, setFormError] = useState('');

    // Enrich expenses with vehicleName if missing
    const enrichedExpenses = expenses.map(exp => {
        if (exp.vehicleName) return exp;
        const veh = vehicles.find(v => v.id === exp.vehicleId);
        return {
            ...exp,
            vehicleName: veh ? `${veh.name} (${veh.regNumber})` : 'Unknown Vehicle'
        };
    });

    // Calculations
    const totalSpent = enrichedExpenses.reduce((acc, curr) => acc + curr.amount, 0);
    const fuelSpent = enrichedExpenses.filter(e => e.type === 'Fuel').reduce((acc, curr) => acc + curr.amount, 0);
    const maintSpent = enrichedExpenses.filter(e => e.type === 'Maintenance').reduce((acc, curr) => acc + curr.amount, 0);
    const tollsSpent = enrichedExpenses.filter(e => ['Tolls', 'Permits', 'Toll'].includes(e.type)).reduce((acc, curr) => acc + curr.amount, 0);
    const otherSpent = totalSpent - fuelSpent - maintSpent - tollsSpent;

    // Filter logs list
    const filteredExpenses = enrichedExpenses.filter(exp => {
        const matchesSearch = exp.vehicleName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            exp.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = filterType === 'All' || exp.type === filterType;
        return matchesSearch && matchesType;
    });

    const getExpenseIcon = (type) => {
        switch (type) {
            case 'Fuel': return <Droplet className="w-4 h-4 text-sky-500 animate-pulse" />;
            case 'Maintenance': return <Settings className="w-4 h-4 text-indigo-500" />;
            case 'Tolls': return <CreditCard className="w-4 h-4 text-emerald-500" />;
            default: return <DollarSign className="w-4 h-4 text-slate-500" />;
        }
    };

    const handleCreateExpense = (e) => {
        e.preventDefault();
        setFormError('');

        const amt = Number(formData.amount);
        if (!formData.vehicleId) {
            setFormError('Please select a commercial asset vehicle.');
            return;
        }
        if (isNaN(amt) || amt <= 0) {
            setFormError('Transaction Amount must be a positive number.');
            return;
        }

        const selectedVeh = vehicles.find(v => v.id === formData.vehicleId);

        const newExpenseObj = {
            id: `exp-${Math.floor(100 + Math.random() * 900)}`,
            vehicleId: formData.vehicleId,
            vehicleName: selectedVeh ? `${selectedVeh.name} (${selectedVeh.regNumber})` : 'Unknown Vehicle',
            type: formData.type,
            amount: amt,
            date: formData.date,
            notes: formData.notes
        };

        onAddExpense(newExpenseObj);
        setIsModalOpen(false);

        // Reset form
        setFormData({
            vehicleId: '',
            type: 'Fuel',
            amount: '',
            date: new Date().toISOString().split('T')[0],
            notes: ''
        });
    };

    // Recharts Monthly trend data
    const monthlyTrendData = [
        { name: 'Jan', Fuel: 3200, Overfitting: 1800, Total: 5000 },
        { name: 'Feb', Fuel: 2900, Overfitting: 1400, Total: 4300 },
        { name: 'Mar', Fuel: 4100, Overfitting: 2200, Total: 6300 },
        { name: 'Apr', Fuel: 3750, Overfitting: 1950, Total: 5700 },
        { name: 'May', Fuel: 4800, Overfitting: 3100, Total: 7900 },
        { name: 'Jun', Fuel: 5120, Overfitting: 2430, Total: 7550 }
    ];

    return (
        <div className="space-y-6">

            {/* Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Fleet Expenses & Fuel Tracking</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Log fuel ticket card usage, toll fares, or other operational expenditures.
                    </p>
                </div>

                <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
                    <Plus className="w-4.5 h-4.5" /> Log New Expense
                </Button>
            </div>

            {/* KPI stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-4 bg-white dark:bg-slate-900">
                    <span className="text-[10px] text-slate-450 uppercase font-semibold">Total OPEX Cost</span>
                    <p className="text-lg font-black text-slate-900 dark:text-white mt-1">${totalSpent.toLocaleString()}</p>
                </Card>
                <Card className="p-4 bg-white dark:bg-slate-900">
                    <span className="text-[10px] text-slate-450 uppercase font-semibold">Fuel Expenses</span>
                    <p className="text-lg font-black text-sky-600 mt-1">${fuelSpent.toLocaleString()}</p>
                </Card>
                <Card className="p-4 bg-white dark:bg-slate-900">
                    <span className="text-[10px] text-slate-450 uppercase font-semibold">Servicing & Repairs</span>
                    <p className="text-lg font-black text-indigo-600 mt-1">${maintSpent.toLocaleString()}</p>
                </Card>
                <Card className="p-4 bg-white dark:bg-slate-900">
                    <span className="text-[10px] text-slate-450 uppercase font-semibold">Tolls & Admin</span>
                    <p className="text-lg font-black text-emerald-600 mt-1">${tollsSpent.toLocaleString()}</p>
                </Card>
            </div>

            {/* Recharts Area trend analysis */}
            <Card className="p-5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-805 space-y-4">
                <div>
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Monthly Expense Trend Analysis</h3>
                    <p className="text-xs text-slate-450 mt-0.5">Aggregate spending across fuel cards and garage operations.</p>
                </div>

                <div className="h-64 mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={monthlyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorFuel" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6C4CF1" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#6C4CF1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-100 dark:stroke-slate-800" />
                            <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                            <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                    border: 'none',
                                    borderRadius: '8px',
                                    color: '#fff',
                                    fontSize: '12px'
                                }}
                            />
                            <Area type="monotone" dataKey="Fuel" stroke="#0EA5E9" strokeWidth={2} fillOpacity={1} fill="url(#colorFuel)" />
                            <Area type="monotone" dataKey="Total" stroke="#6C4CF1" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            {/* Roster lists logs filters */}
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Operational Expense Logs</h2>

            <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4 border-slate-205 dark:border-slate-805">
                <div className="relative max-w-sm w-full">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search expense codes or fleet..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 dark:bg-slate-950 border border-slate-205 dark:border-slate-850 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-semibold"
                    />
                </div>

                <div className="flex flex-wrap gap-1.5 self-start md:self-auto">
                    {['All', 'Fuel', 'Maintenance', 'Tolls', 'Administrative'].map(type => {
                        const isActive = filterType === type;
                        return (
                            <button
                                key={type}
                                onClick={() => setFilterType(type)}
                                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${isActive
                                    ? 'bg-primary text-white border-primary shadow-sm'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-850 dark:hover:bg-slate-800'
                                    }`}
                            >
                                {type}
                            </button>
                        );
                    })}
                </div>
            </Card>

            {/* Log list rows */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-808 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                            <th className="px-6 py-3.5">Ref ID</th>
                            <th className="px-6 py-3.5">Vehicle</th>
                            <th className="px-6 py-3.5">Type</th>
                            <th className="px-6 py-3.5 text-right">Amount</th>
                            <th className="px-6 py-3.5">Date</th>
                            <th className="px-6 py-3.5">Notes</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                        {filteredExpenses.map(exp => (
                            <tr key={exp.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                                <td className="px-6 py-3 font-mono font-bold text-slate-850 dark:text-white">{exp.id}</td>
                                <td className="px-6 py-3 font-semibold text-slate-700 dark:text-slate-300">{exp.vehicleName.split(' (')[0]}</td>
                                <td className="px-6 py-3">
                                    <span className="flex items-center gap-1.5 font-semibold">
                                        {getExpenseIcon(exp.type)}
                                        {exp.type}
                                    </span>
                                </td>
                                <td className="px-6 py-3 text-right font-mono font-bold text-slate-900 dark:text-white">${exp.amount.toLocaleString()}</td>
                                <td className="px-6 py-3 text-slate-500">{exp.date}</td>
                                <td className="px-6 py-3 text-slate-450 font-medium truncate max-w-[200px]">{exp.notes || '---'}</td>
                            </tr>
                        ))}
                        {filteredExpenses.length === 0 && (
                            <tr>
                                <td colSpan="6" className="py-8 text-center text-slate-450">No expense records match criteria.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* ---------------- NEW EXPENSE MODAL ---------------- */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Log Fleet Transaction Expense"
                size="md"
            >
                <form onSubmit={handleCreateExpense} className="space-y-4">

                    {formError && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs flex gap-2 text-danger font-semibold">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{formError}</span>
                        </div>
                    )}

                    <div>
                        <label className="block text-xs font-bold text-slate-705 dark:text-slate-300 mb-1.5 uppercase">Commercial Fleet Vehicle</label>
                        <select
                            value={formData.vehicleId}
                            onChange={(e) => setFormData(prev => ({ ...prev, vehicleId: e.target.value }))}
                            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary font-semibold"
                        >
                            <option value="">Select vehicle asset...</option>
                            {vehicles.map(v => (
                                <option key={v.id} value={v.id}>{v.name} ({v.regNumber})</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-705 dark:text-slate-300 mb-1.5 uppercase">Expense category Class</label>
                            <select
                                value={formData.type}
                                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary font-semibold"
                            >
                                <option value="Fuel">Fuel ticket</option>
                                <option value="Maintenance">Maintenance garage</option>
                                <option value="Tolls">Road Tolls</option>
                                <option value="Administrative">Administrative permit</option>
                            </select>
                        </div>

                        <Input
                            label="Transaction Cost ($)"
                            type="number"
                            placeholder="e.g. 450"
                            value={formData.amount}
                            onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                            required
                        />
                    </div>

                    <Input
                        label="Transaction date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                        required
                    />

                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-705 dark:text-slate-300 uppercase">Operational/Reference notes</label>
                        <textarea
                            rows="2"
                            placeholder="Provide transaction vendor/receipt references..."
                            value={formData.notes}
                            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary font-semibold"
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                        <Button type="button" variant="secondary" size="md" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary" size="md">
                            Log Expense
                        </Button>
                    </div>

                </form>
            </Modal>

        </div>
    );
}
