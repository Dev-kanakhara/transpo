import React, { useState } from 'react';
import { Search, Sun, Moon, Bell, Shield, User, Menu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Badge } from './ui/BaseComponents';
import { NOTIFICATIONS } from '../data/mockData';

export default function Navbar({
    toggleSidebar,
    onNotificationClick,
    notifications = NOTIFICATIONS
}) {
    const { theme, toggleTheme } = useTheme();
    const { user } = useAuth();

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const roleColors = {
        'Fleet Manager': 'success',
        'Dispatcher': 'info',
        'Safety Officer': 'warning',
        'Financial Analyst': 'danger'
    };

    return (
        <header className="sticky top-0 z-30 h-16 border-b border-slate-200 dark:border-slate-850 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 w-full">
            {/* Left side: Hamburger (Mobile) + Search */}
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={toggleSidebar}
                    className="p-1.5 rounded-lg lg:hidden border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                >
                    <Menu className="w-5 h-5" />
                </button>

                {/* Global Search Bar */}
                <div className="relative max-w-md w-full hidden sm:block">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search vehicles, drivers, trips, logs..."
                        className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary focus:bg-white dark:focus:bg-slate-950 transition-all"
                    />
                </div>
            </div>

            {/* Right side Actions */}
            <div className="flex items-center gap-3 sm:gap-4.5">

                {/* Dark Mode Switcher */}
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Toggle Theme"
                >
                    {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
                </button>

                {/* Action Notifications Center */}
                <button
                    onClick={onNotificationClick}
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 relative transition-colors cursor-pointer"
                    title="Notification Center"
                >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 w-4.5 h-4.5 bg-danger text-[10px] font-bold text-white rounded-full flex items-center justify-center ring-2 ring-white dark:ring-slate-900 animate-pulse">
                            {unreadCount}
                        </span>
                    )}
                </button>

                <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

                {/* User Identity Details */}
                <div className="flex items-center gap-3">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</p>
                        <div className="flex items-center gap-1.5 mt-0.5 justify-end">
                            <Shield className="w-3 h-3 text-primary" />
                            <Badge variant={roleColors[user?.role] || 'neutral'} className="text-[10px] px-1.5 py-0">
                                {user?.role}
                            </Badge>
                        </div>
                    </div>

                    <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
                        {user?.avatar ? (
                            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                            <User className="w-5 h-5 text-slate-500" />
                        )}
                    </div>
                </div>

            </div>
        </header>
    );
}
