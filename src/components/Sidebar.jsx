import React from 'react';
import {
    LayoutDashboard,
    Truck,
    Users,
    Compass,
    Wrench,
    Flame,
    BarChart3,
    Bell,
    Settings,
    ChevronLeft,
    ChevronRight,
    LogOut,
    Lock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/BaseComponents';

export default function Sidebar({
    currentTab,
    setCurrentTab,
    isOpen,
    setIsOpen
}) {
    const { user, logout, checkRole } = useAuth();

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Fleet Manager', 'Dispatcher', 'Safety Officer', 'Financial Analyst'] },
        { id: 'vehicles', label: 'Vehicles', icon: Truck, roles: ['Fleet Manager', 'Dispatcher'] },
        { id: 'drivers', label: 'Drivers', icon: Users, roles: ['Fleet Manager', 'Dispatcher', 'Safety Officer'] },
        { id: 'trips', label: 'Trips', icon: Compass, roles: ['Fleet Manager', 'Dispatcher'] },
        { id: 'maintenance', label: 'Maintenance', icon: Wrench, roles: ['Fleet Manager', 'Dispatcher', 'Safety Officer'] },
        { id: 'fuel-expenses', label: 'Fuel & Expenses', icon: Flame, roles: ['Fleet Manager', 'Dispatcher', 'Financial Analyst'] },
        { id: 'reports', label: 'Reports', icon: BarChart3, roles: ['Fleet Manager', 'Financial Analyst'] },
        { id: 'notifications', label: 'Notifications', icon: Bell, roles: ['Fleet Manager', 'Dispatcher', 'Safety Officer', 'Financial Analyst'] },
        { id: 'settings', label: 'Settings', icon: Settings, roles: ['Fleet Manager', 'Safety Officer', 'Financial Analyst'] },
    ];

    return (
        <aside
            className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col ${isOpen ? 'w-64' : 'w-20'
                }`}
        >
            {/* Brand Header */}
            <div className="flex items-center justify-between px-5 h-16 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2.5 overflow-hidden">
                    <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white font-extrabold text-lg shrink-0 shadow-md shadow-primary/30">
                        T
                    </div>
                    {isOpen && (
                        <span className="font-extrabold text-base tracking-wide bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent truncate">
                            TransitOps
                        </span>
                    )}
                </div>

                {/* Toggle Collapse */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="hidden md:flex p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                >
                    {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
            </div>

            {/* Navigation list */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto min-h-0">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const hasAccess = item.roles.includes(user?.role);
                    const isActive = currentTab === item.id;

                    return (
                        <button
                            key={item.id}
                            disabled={!hasAccess}
                            onClick={() => {
                                if (hasAccess) setCurrentTab(item.id);
                            }}
                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all group cursor-pointer ${isActive
                                    ? 'bg-primary/10 text-primary dark:bg-primary/20'
                                    : hasAccess
                                        ? 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                                        : 'text-slate-350 dark:text-slate-655 cursor-not-allowed opacity-60'
                                }`}
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-primary' : 'text-slate-400 group-hover:text-slate-500 dark:group-hover:text-slate-300'
                                    }`} />
                                {isOpen && <span className="truncate">{item.label}</span>}
                            </div>

                            {/* Lock Badge for RBAC Showcase */}
                            {isOpen && !hasAccess && (
                                <Lock className="w-3.5 h-3.5 text-slate-350 dark:text-slate-600 shrink-0" />
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* Footer Profile */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
                <div className="flex items-center gap-3 overflow-hidden">
                    <img
                        src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'}
                        alt={user?.name || 'User'}
                        className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-slate-800 shrink-0"
                    />
                    {isOpen && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate leading-tight">
                                {user?.name || 'Anonymous User'}
                            </p>
                            <p className="text-xs text-slate-450 dark:text-slate-400 truncate mt-0.5">
                                {user?.role || 'Guest'}
                            </p>
                        </div>
                    )}
                    {isOpen && (
                        <button
                            onClick={logout}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-danger hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer"
                            title="Sign Out"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>
        </aside>
    );
}
