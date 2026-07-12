import React from 'react';

// ================= BUTTON =================
export function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled,
    onClick,
    type = 'button',
    ...props
}) {
    const baseStyle = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

    const variants = {
        primary: 'bg-primary text-white hover:bg-primary-dark shadow-sm active:scale-[0.98]',
        secondary: 'bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 active:scale-[0.98]',
        outline: 'border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800/50 active:scale-[0.98]',
        ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100',
        danger: 'bg-danger text-white hover:bg-red-600 shadow-sm active:scale-[0.98]',
        warning: 'bg-warning text-white hover:bg-amber-600 shadow-sm active:scale-[0.98]',
        success: 'bg-success text-white hover:bg-emerald-600 shadow-sm active:scale-[0.98]'
    };

    const sizes = {
        sm: 'text-xs px-3 py-1.5 gap-1.5',
        md: 'text-sm px-4 py-2 gap-2',
        lg: 'text-base px-5 py-2.5 gap-2.5',
        icon: 'p-2 rounded-lg'
    };

    return (
        <button
            type={type}
            className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
}

// ================= CARD =================
export function Card({ children, className = '', ...props }) {
    return (
        <div
            className={`bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ children, className = '', ...props }) {
    return (
        <div className={`px-6 py-5 border-b border-slate-100 dark:border-slate-800 ${className}`} {...props}>
            {children}
        </div>
    );
}

export function CardTitle({ children, className = '', ...props }) {
    return (
        <h3 className={`text-lg font-semibold text-slate-900 dark:text-white tracking-tight ${className}`} {...props}>
            {children}
        </h3>
    );
}

export function CardDescription({ children, className = '', ...props }) {
    return (
        <p className={`text-sm text-slate-500 dark:text-slate-400 mt-1 ${className}`} {...props}>
            {children}
        </p>
    );
}

export function CardContent({ children, className = '', ...props }) {
    return (
        <div className={`p-6 ${className}`} {...props}>
            {children}
        </div>
    );
}

export function CardFooter({ children, className = '', ...props }) {
    return (
        <div className={`px-6 py-4 bg-slate-50/50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 ${className}`} {...props}>
            {children}
        </div>
    );
}

// ================= BADGE =================
export function Badge({ children, variant = 'info', className = '', ...props }) {
    const baseStyle = 'inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full border gap-1';

    const variants = {
        info: 'bg-indigo-55/40 text-indigo-700 border-indigo-200/50 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800/60',
        success: 'bg-emerald-55/40 text-emerald-700 border-emerald-250/30 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/40',
        warning: 'bg-amber-55/40 text-amber-700 border-amber-250/30 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/40',
        danger: 'bg-rose-55/40 text-rose-700 border-rose-250/30 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/40',
        neutral: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700/60'
    };

    return (
        <span className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
            {children}
        </span>
    );
}

// ================= INPUT =================
export function Input({
    label,
    error,
    id,
    type = 'text',
    className = '',
    ...props
}) {
    return (
        <div className="w-full">
            {label && (
                <label htmlFor={id} className="block text-xs font-semibold text-slate-800 dark:text-slate-350 mb-1.5 uppercase tracking-wide">
                    {label}
                </label>
            )}
            <input
                id={id}
                type={type}
                className={`w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-280 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-655 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-60 disabled:cursor-not-allowed ${error ? 'border-danger focus:ring-danger' : ''} ${className}`}
                {...props}
            />
            {error && (
                <p className="mt-1 text-xs text-danger font-medium">{error}</p>
            )}
        </div>
    );
}
