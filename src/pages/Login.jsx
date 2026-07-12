import React, { useState } from 'react';
import { useAuth, ROLES } from '../context/AuthContext';
import { Button, Card, Input } from '../components/ui/BaseComponents';
import { Truck, Shield, ShieldCheck, UserCheck, Briefcase, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
    const { login } = useAuth();
    const [selectedRole, setSelectedRole] = useState(ROLES.FLEET_MANAGER);
    const [email, setEmail] = useState('sarah.j@transitops.com');
    const [password, setPassword] = useState('••••••••');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Users template details to map emails dynamically to selection cards
    const roleMetadata = [
        {
            role: ROLES.FLEET_MANAGER,
            email: 'sarah.j@transitops.com',
            title: 'Fleet Manager',
            desc: 'Full operational control, asset assignment, ROI reports.',
            icon: ShieldCheck,
            color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-100 dark:border-emerald-950',
            activeColor: 'ring-2 ring-emerald-500 border-emerald-500'
        },
        {
            role: ROLES.DISPATCHER,
            email: 'marcus.b@transitops.com',
            title: 'Dispatcher',
            desc: 'Route optimization, trip wizard dispatching, status updates.',
            icon: Truck,
            color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 border-blue-105 dark:border-blue-950',
            activeColor: 'ring-2 ring-blue-500 border-blue-500'
        },
        {
            role: ROLES.SAFETY_OFFICER,
            email: 'elena.r@transitops.com',
            title: 'Safety Officer',
            desc: 'License renewals, driver audit compliance, safety scores.',
            icon: Shield,
            color: 'bg-amber-55/7 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400 border-amber-105 dark:border-amber-950',
            activeColor: 'ring-2 ring-amber-500 border-amber-500'
        },
        {
            role: ROLES.FINANCIAL_ANALYST,
            email: 'david.c@transitops.com',
            title: 'Financial Analyst',
            desc: 'Fuel receipts, maintenance audits, cost-per-km trends.',
            icon: Briefcase,
            color: 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400 border-rose-105 dark:border-rose-950',
            activeColor: 'ring-2 ring-rose-500 border-rose-500'
        }
    ];

    const handleRoleChange = (role, defaultEmail) => {
        setSelectedRole(role);
        setEmail(defaultEmail);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            login(selectedRole);
            setLoading(false);
        }, 800); // realistic small delay
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Decorative Blur Spheres */}
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-accent/10 blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10"
            >
                {/* Intro branding panel */}
                <div className="lg:col-span-5 text-slate-800 dark:text-white flex flex-col justify-center space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-primary/30">
                            T
                        </div>
                        <div>
                            <h1 className="text-2xl font-extrabold tracking-tight">TransitOps</h1>
                            <p className="text-xs font-semibold text-primary uppercase tracking-wider">Transport Operations Control</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white">
                            Smart fleet and dispatch management
                        </h2>
                        <p className="text-sm text-slate-505 dark:text-slate-400">
                            A comprehensive operational control tower featuring role-based dashboards, auto-optimizing trip planners, real-time maintenance logs, and fuel analytics.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                        <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-primary" /> Role Based Access</span>
                        <span className="flex items-center gap-1.5"><UserCheck className="w-4 h-4 text-primary" /> Audit Trail</span>
                    </div>
                </div>

                {/* Login form Card */}
                <Card className="lg:col-span-7 border-slate-200 dark:border-slate-850 p-6 sm:p-8 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
                    <div className="mb-6 text-center sm:text-left">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Account Access</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Select your team role to sign in to your dashboard.</p>
                    </div>

                    {/* Role selector grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                        {roleMetadata.map((m) => {
                            const Icon = m.icon;
                            const isSelected = selectedRole === m.role;
                            return (
                                <button
                                    key={m.role}
                                    type="button"
                                    onClick={() => handleRoleChange(m.role, m.email)}
                                    className={`flex flex-col text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 transition-all cursor-pointer ${isSelected ? 'ring-1 ring-primary border-primary bg-primary/[0.03] dark:bg-primary/[0.04]' : 'bg-slate-50/50 hover:bg-slate-50 dark:bg-slate-950/20'
                                        }`}
                                >
                                    <div className="flex items-center gap-2.5 mb-1.5">
                                        <div className={`p-1.5 rounded-lg border ${m.color}`}>
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <span className="font-bold text-xs text-slate-900 dark:text-white">{m.title}</span>
                                    </div>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal line-clamp-2">
                                        {m.desc}
                                    </p>
                                </button>
                            );
                        })}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Email Address"
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <div className="relative">
                            <Input
                                label="Password"
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3.5 top-[28px] text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                            >
                                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                            </button>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 w-4 accent-primary rounded text-white border-slate-300 dark:border-slate-800"
                                    defaultChecked
                                />
                                Remember this device
                            </label>
                            <a href="#" className="font-semibold text-primary hover:underline">
                                Forgot password?
                            </a>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full py-2.5 font-bold text-sm tracking-wide mt-2"
                            disabled={loading}
                        >
                            {loading ? 'Authorizing Access...' : `Sign In as ${selectedRole}`}
                        </Button>
                    </form>
                </Card>
            </motion.div>
        </div>
    );
}
