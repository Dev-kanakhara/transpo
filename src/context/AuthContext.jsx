import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const ROLES = {
    FLEET_MANAGER: 'Fleet Manager',
    DISPATCHER: 'Dispatcher',
    SAFETY_OFFICER: 'Safety Officer',
    FINANCIAL_ANALYST: 'Financial Analyst'
};

const DEFAULT_USERS = {
    [ROLES.FLEET_MANAGER]: { name: 'Sarah Jenkins', email: 'sarah.j@transitops.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
    [ROLES.DISPATCHER]: { name: 'Marcus Brody', email: 'marcus.b@transitops.com', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    [ROLES.SAFETY_OFFICER]: { name: 'Elena Rostova', email: 'elena.r@transitops.com', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' },
    [ROLES.FINANCIAL_ANALYST]: { name: 'David Cho', email: 'david.c@transitops.com', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
};

export function AuthProvider({ children }) {
    // If null, the user is unauthenticated (render Login page)
    // Let's default to FLEET_MANAGER to make development/testing smooth, but toggleable.
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('transitops_user');
        return savedUser ? JSON.parse(savedUser) : null; // Start at login screen by default
    });

    const login = (role) => {
        const mockUser = {
            ...DEFAULT_USERS[role],
            role: role
        };
        setUser(mockUser);
        localStorage.setItem('transitops_user', JSON.stringify(mockUser));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('transitops_user');
    };

    // Helper values for role checks
    const checkRole = {
        isFleetManager: user?.role === ROLES.FLEET_MANAGER,
        isDispatcher: user?.role === ROLES.DISPATCHER,
        isSafetyOfficer: user?.role === ROLES.SAFETY_OFFICER,
        isFinancialAnalyst: user?.role === ROLES.FINANCIAL_ANALYST,
        hasAccess: (allowedRoles) => allowedRoles.includes(user?.role)
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, checkRole, ROLES }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
