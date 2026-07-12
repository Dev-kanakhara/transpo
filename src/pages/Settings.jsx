import React, { useState } from 'react';
import {
    Save,
    Shield,
    Key,
    Globe,
    Settings as SettingsIcon,
    RefreshCw,
    Eye,
    EyeOff,
    UserCheck,
    Building
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Badge, Input } from '../components/ui/BaseComponents';

export default function Settings() {
    const { user } = useAuth();

    // States - Company settings
    const [companyData, setCompanyData] = useState({
        name: 'TransitOps Logistics Inc.',
        address: '100 Expressway Blvd, Dallas, TX',
        timezone: 'UTC -5 (EST)',
        currency: 'USD ($)'
    });

    // States - Integration parameters
    const [telemetryInterval, setTelemetryInterval] = useState(30);
    const [apiKey, setApiKey] = useState('tok_sk_transitops_pro_82572b910ca8f4e2');
    const [showKey, setShowKey] = useState(false);

    // States - Simulated users database (RBAC)
    const [systemUsers, setSystemUsers] = useState([
        { id: 'u1', name: 'John Doe', email: 'john@transitops.io', role: 'Fleet Manager' },
        { id: 'u2', name: 'Jane Smith', email: 'jane@transitops.io', role: 'Dispatcher' },
        { id: 'u3', name: 'Alice Johnson', email: 'alice@transitops.io', role: 'Safety Officer' },
        { id: 'u4', name: 'Bob Brown', email: 'bob@transitops.io', role: 'Financial Analyst' }
    ]);

    const handleRoleChange = (userId, newRole) => {
        setSystemUsers(prev => prev.map(u => {
            if (u.id === userId) {
                return { ...u, role: newRole };
            }
            return u;
        }));
        alert(`Success: User role successfully updated to ${newRole}.`);
    };

    const handleSaveCompany = (e) => {
        e.preventDefault();
        alert('Success: Company configurations initialized and persistent in theme workspace contexts.');
    };

    return (
        <div className="space-y-6">

            {/* Title */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Workspace Configurations & Administration</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Manage corporate profile specs, API tokens, and team accessibility access rights.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                {/* Left Column: Company & Integrations */}
                <div className="space-y-6 lg:col-span-2">

                    {/* Section 1: Company Profile */}
                    <Card className="p-5 bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-805 space-y-4">
                        <h3 className="font-extrabold text-sm text-slate-850 dark:text-white uppercase tracking-wider flex items-center gap-2">
                            <Building className="w-4 h-4 text-primary" /> Company Profile Details
                        </h3>

                        <form onSubmit={handleSaveCompany} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="Registered Company Identifier"
                                    value={companyData.name}
                                    onChange={(e) => setCompanyData(prev => ({ ...prev, name: e.target.value }))}
                                    required
                                />
                                <Input
                                    label="Headquarters corporate Address"
                                    value={companyData.address}
                                    onChange={(e) => setCompanyData(prev => ({ ...prev, address: e.target.value }))}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-705 dark:text-slate-350 mb-1.5 uppercase">Operational Timezone</label>
                                    <select
                                        value={companyData.timezone}
                                        onChange={(e) => setCompanyData(prev => ({ ...prev, timezone: e.target.value }))}
                                        className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary font-semibold"
                                    >
                                        <option value="UTC -8 (PST)">UTC -8 (Pacific Standard Time)</option>
                                        <option value="UTC -5 (EST)">UTC -5 (Eastern Standard Time)</option>
                                        <option value="UTC +0 (GMT)">UTC +0 (Greenwich Mean Time)</option>
                                        <option value="UTC +1 (CET)">UTC +1 (Central European Time)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-705 dark:text-slate-350 mb-1.5 uppercase">Accounting Currency</label>
                                    <select
                                        value={companyData.currency}
                                        onChange={(e) => setCompanyData(prev => ({ ...prev, currency: e.target.value }))}
                                        className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary font-semibold"
                                    >
                                        <option value="USD ($)">USD ($) - United States Dollar</option>
                                        <option value="EUR (€)">EUR (€) - Euro Currency</option>
                                        <option value="GBP (£)">GBP (£) - British Pound</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <Button type="submit" variant="primary" size="sm" className="flex items-center gap-1.5">
                                    <Save className="w-4 h-4" /> Save General Specs
                                </Button>
                            </div>

                        </form>
                    </Card>

                    {/* Section 2: Integrations */}
                    <Card className="p-5 bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-805 space-y-4">
                        <h3 className="font-extrabold text-sm text-slate-850 dark:text-white uppercase tracking-wider flex items-center gap-2">
                            <Key className="w-4 h-4 text-emerald-500" /> API Integrations & Telemetry
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-705 dark:text-slate-300 mb-1.5 uppercase">GPS Telemetry Polling Rate</label>
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        min="5"
                                        max="120"
                                        value={telemetryInterval}
                                        onChange={(e) => setTelemetryInterval(Number(e.target.value))}
                                        className="flex-1 accent-primary"
                                    />
                                    <span className="text-xs font-mono font-bold text-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 rounded border border-slate-200 dark:border-slate-850 outline-none">
                                        {telemetryInterval} Seconds
                                    </span>
                                </div>
                                <p className="text-[10px] text-slate-450 mt-1 flex items-center gap-1">
                                    <RefreshCw className="w-3 h-3 text-slate-400 animate-spin" /> High-frequency polling tracks real-time driver coordinates on maps.
                                </p>
                            </div>

                            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                                <label className="block text-xs font-bold text-slate-705 dark:text-slate-300 uppercase">Integrations Private API Access Token</label>
                                <div className="relative flex items-center w-full">
                                    <input
                                        type={showKey ? 'text' : 'password'}
                                        value={apiKey}
                                        readOnly
                                        className="w-full px-3.5 pr-10 py-2 text-xs font-mono bg-slate-50/50 dark:bg-slate-950 border border-slate-205 dark:border-slate-850 rounded-lg text-slate-900 dark:text-white focus:outline-none"
                                    />
                                    <button
                                        onClick={() => setShowKey(!showKey)}
                                        className="absolute right-3 text-slate-400 hover:text-slate-700 cursor-pointer"
                                    >
                                        {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </Card>

                </div>

                {/* Right Column: Roles & Team Members roster */}
                <div className="space-y-6 lg:col-span-1">

                    <Card className="p-5 bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-805 space-y-4">
                        <div>
                            <h3 className="font-extrabold text-sm text-slate-850 dark:text-white uppercase tracking-wider flex items-center gap-2">
                                <Shield className="w-4 h-4 text-indigo-500" /> Access Privileges (RBAC)
                            </h3>
                            <p className="text-[10px] text-slate-450 mt-0.5">Toggle access permissions by changing administrative user roles.</p>
                        </div>

                        <div className="space-y-3.5 divide-y divide-slate-100 dark:divide-slate-800">
                            {systemUsers.map((u, idx) => (
                                <div key={u.id} className={`space-y-2 ${idx > 0 ? 'pt-3.5' : ''}`}>
                                    <div className="flex justify-between items-center text-xs">
                                        <div>
                                            <span className="font-bold text-slate-800 dark:text-white">{u.name}</span>
                                            <p className="text-[10px] text-slate-400 mt-0.5">{u.email}</p>
                                        </div>
                                        <Badge variant={
                                            u.role === 'Fleet Manager' ? 'success' :
                                                u.role === 'Dispatcher' ? 'info' :
                                                    u.role === 'Safety Officer' ? 'warning' : 'danger'
                                        } className="text-[9px] px-1.5 py-0 font-bold">{u.role}</Badge>
                                    </div>

                                    <div className="flex gap-2">
                                        <select
                                            value={u.role}
                                            onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                            className="w-full text-[10px] px-2 py-1 bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-850 rounded text-slate-700 dark:text-slate-300 font-semibold cursor-pointer outline-none"
                                        >
                                            <option value="Fleet Manager">Fleet Manager</option>
                                            <option value="Dispatcher">Dispatcher</option>
                                            <option value="Safety Officer">Safety Officer</option>
                                            <option value="Financial Analyst">Financial Analyst</option>
                                        </select>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                </div>

            </div>

        </div>
    );
}
