import React, { useState } from 'react';
import {
    Plus,
    Wrench,
    MapPin,
    Clock,
    DollarSign,
    User,
    AlertTriangle,
    CheckCircle,
    ShieldAlert,
    ArrowRight,
    ClipboardList
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Badge } from '../components/ui/BaseComponents';
import { Drawer } from '../components/ui/OverlaysAndTabs';

export default function Maintenance({
    maintenances = [],
    onUpdateMaintenance,
    onScheduleMaintenance
}) {
    const { user, checkRole } = useAuth();

    // States
    const [selectedMain, setSelectedMain] = useState(null);

    // Kanban list partitioning
    const scheduledJobs = maintenances.filter(m => m.status === 'Scheduled');
    const inProgressJobs = maintenances.filter(m => m.status === 'In Progress');
    const completedJobs = maintenances.filter(m => m.status === 'Completed');

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High': return 'danger';
            case 'Medium': return 'warning';
            case 'Low': return 'info';
            default: return 'neutral';
        }
    };

    const handleTransitStatus = (id, newStatus) => {
        const patch = { status: newStatus };
        if (newStatus === 'Completed') {
            // Set spent cost equal to estimate for demo simplicity
            const job = maintenances.find(m => m.id === id);
            patch.spentCost = job?.estimatedCost || 500;
        }

        onUpdateMaintenance(id, patch);

        // sync visual selected drawer
        if (selectedMain?.id === id) {
            setSelectedMain(prev => ({ ...prev, ...patch }));
        }
    };

    return (
        <div className="space-y-6">

            {/* Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Fleet Maintenance Workflows</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Track asset diagnostics, repairs, and servicing queues.
                    </p>
                </div>
            </div>

            {/* Kanban Board Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full items-start">

                {/* Lane 1: Scheduled */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-205 dark:border-slate-805">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                            <h2 className="text-sm font-bold text-slate-850 dark:text-white">Scheduled / Diagnostics</h2>
                        </div>
                        <Badge variant="neutral">{scheduledJobs.length}</Badge>
                    </div>

                    <div className="space-y-3">
                        {scheduledJobs.map(job => (
                            <Card
                                key={job.id}
                                className="p-4 mx-[1px] hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md cursor-pointer transition-all space-y-3"
                                onClick={() => setSelectedMain(job)}
                            >
                                <div className="flex justify-between items-start gap-2">
                                    <span className="font-extrabold text-xs text-slate-900 dark:text-white line-clamp-2">{job.issue}</span>
                                    <Badge variant={getPriorityColor(job.priority)} className="text-[9px] px-1.5 py-0 shrink-0">{job.priority}</Badge>
                                </div>
                                <p className="font-mono text-[10px] text-slate-400 font-semibold">{job.vehicleName.split(' (')[0]}</p>

                                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                                    <span className="truncate">Shop: <strong>{job.mechanic.split(' &')[0]}</strong></span>
                                    <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">${job.estimatedCost}</span>
                                </div>
                            </Card>
                        ))}
                        {scheduledJobs.length === 0 && (
                            <div className="py-8 text-center text-slate-350 dark:text-slate-655 text-xs bg-slate-50/50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">No scheduled servicing.</div>
                        )}
                    </div>
                </div>

                {/* Lane 2: In Progress */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-205 dark:border-slate-805">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                            <h2 className="text-sm font-bold text-slate-850 dark:text-white">Active Repairs</h2>
                        </div>
                        <Badge variant="neutral">{inProgressJobs.length}</Badge>
                    </div>

                    <div className="space-y-3">
                        {inProgressJobs.map(job => (
                            <Card
                                key={job.id}
                                className="p-4 mx-[1px] hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md cursor-pointer transition-all space-y-3 ring-1 ring-amber-500/30"
                                onClick={() => setSelectedMain(job)}
                            >
                                <div className="flex justify-between items-start gap-2">
                                    <span className="font-extrabold text-xs text-slate-900 dark:text-white line-clamp-2">{job.issue}</span>
                                    <Badge variant={getPriorityColor(job.priority)} className="text-[9px] px-1.5 py-0 shrink-0">{job.priority}</Badge>
                                </div>
                                <p className="font-mono text-[10px] text-slate-400 font-semibold">{job.vehicleName.split(' (')[0]}</p>

                                <div className="flex items-center justify-between text-[11px] text-slate-505 pt-2 border-t border-slate-100 dark:border-slate-800">
                                    <span className="truncate">Shop: <strong>{job.mechanic.split(' &')[0]}</strong></span>
                                    <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">${job.estimatedCost}</span>
                                </div>
                            </Card>
                        ))}
                        {inProgressJobs.length === 0 && (
                            <div className="py-8 text-center text-slate-350 dark:text-slate-655 text-xs bg-slate-50/50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">No active repairs in shops.</div>
                        )}
                    </div>
                </div>

                {/* Lane 3: Completed */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-205 dark:border-slate-805">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                            <h2 className="text-sm font-bold text-slate-850 dark:text-white">Completed Servicing</h2>
                        </div>
                        <Badge variant="neutral">{completedJobs.length}</Badge>
                    </div>

                    <div className="space-y-3">
                        {completedJobs.map(job => (
                            <Card
                                key={job.id}
                                className="p-4 mx-[1px] hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md cursor-pointer transition-all space-y-3 opacity-80"
                                onClick={() => setSelectedMain(job)}
                            >
                                <div className="flex justify-between items-start gap-2">
                                    <span className="font-bold text-xs text-slate-700 dark:text-slate-305 line-clamp-2 line-through">{job.issue}</span>
                                    <Badge variant="success" className="text-[9px] px-1.5 py-0 shrink-0">Done</Badge>
                                </div>
                                <p className="font-mono text-[10px] text-slate-400 font-semibold">{job.vehicleName.split(' (')[0]}</p>

                                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-105 dark:border-slate-800">
                                    <span className="truncate">Shop: <strong>{job.mechanic.split(' &')[0]}</strong></span>
                                    <span className="font-mono font-bold text-emerald-600">${job.spentCost} spent</span>
                                </div>
                            </Card>
                        ))}
                        {completedJobs.length === 0 && (
                            <div className="py-8 text-center text-slate-355 dark:text-slate-655 text-xs bg-slate-50/50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">No completed logs this week.</div>
                        )}
                    </div>
                </div>

            </div>

            {/* ---------------- MAINTENANCE DETAIL DRAWER ---------------- */}
            <Drawer
                isOpen={!!selectedMain}
                onClose={() => setSelectedMain(null)}
                title="Maintenance Job Ticket"
                size="lg"
            >
                {selectedMain && (
                    <div className="flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/50">
                        {/* Header section */}
                        <div className="p-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex justify-between items-start gap-4">
                                <div>
                                    <h3 className="font-black text-base text-slate-950 dark:text-white leading-snug">{selectedMain.issue}</h3>
                                    <p className="text-xs text-slate-450 dark:text-slate-400 font-medium mt-1">Vehicle: <strong>{selectedMain.vehicleName}</strong></p>
                                </div>
                                <Badge variant={getPriorityColor(selectedMain.priority)}>{selectedMain.priority} Priority</Badge>
                            </div>

                            {/* Transit controls (Fleet Managers & Dispatchers restricted) */}
                            {checkRole.hasAccess(['Fleet Manager', 'Dispatcher']) && selectedMain.status !== 'Completed' && (
                                <div className="flex gap-2 mt-4.5 pt-4.5 border-t border-slate-100 dark:border-slate-800/80">
                                    {selectedMain.status === 'Scheduled' && (
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() => handleTransitStatus(selectedMain.id, 'In Progress')}
                                        >
                                            Arrived at Shop & Initiate Repair
                                        </Button>
                                    )}
                                    {selectedMain.status === 'In Progress' && (
                                        <Button
                                            variant="success"
                                            size="sm"
                                            onClick={() => handleTransitStatus(selectedMain.id, 'Completed')}
                                        >
                                            Signing-Off Repair & Complete
                                        </Button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Scrollable details */}
                        <div className="p-6 space-y-6 flex-1 overflow-y-auto max-h-[60vh]">

                            {/* Cost stats */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <Card className="p-4 bg-white dark:bg-slate-900 text-xs">
                                    <span className="text-[10px] text-slate-445 uppercase font-semibold">Service Mechanic Shop</span>
                                    <p className="font-bold text-slate-800 dark:text-slate-205 mt-1.5">{selectedMain.mechanic}</p>
                                </Card>
                                <Card className="p-4 bg-white dark:bg-slate-900 text-xs">
                                    <span className="text-[10px] text-slate-445 uppercase font-semibold">Target Deadline Date</span>
                                    <p className="font-bold text-slate-800 dark:text-slate-205 mt-1.5">{selectedMain.dueDate}</p>
                                </Card>
                                <Card className="p-4 bg-white dark:bg-slate-900 text-xs">
                                    <span className="text-[10px] text-slate-440 uppercase font-semibold">Servicing Cost</span>
                                    <p className="font-extrabold text-sm mt-1">
                                        {selectedMain.status === 'Completed'
                                            ? <span className="text-emerald-600">${selectedMain.spentCost} (Paid)</span>
                                            : <span className="text-slate-655">${selectedMain.estimatedCost} (Est)</span>
                                        }
                                    </p>
                                </Card>
                            </div>

                            {/* Parts Details table list */}
                            {selectedMain.parts && selectedMain.parts.length > 0 && (
                                <div className="space-y-2">
                                    <h4 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Parts & Labor Allocation Ledger</h4>

                                    <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-xl overflow-hidden text-xs">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-205 dark:border-slate-808 text-slate-500 font-semibold">
                                                    <th className="px-4 py-2.5">Part Details</th>
                                                    <th className="px-4 py-2.5 text-center">Qty</th>
                                                    <th className="px-4 py-2.5 text-right">Cost</th>
                                                    <th className="px-4 py-2.5 text-right">Total</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                                                {selectedMain.parts.map((p, idx) => (
                                                    <tr key={idx}>
                                                        <td className="px-4 py-2.5 font-medium text-slate-700 dark:text-slate-300">{p.name}</td>
                                                        <td className="px-4 py-2.5 text-center font-semibold text-slate-655">{p.qty}</td>
                                                        <td className="px-4 py-2.5 text-right font-mono text-slate-650">${p.cost}</td>
                                                        <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-800 dark:text-white">${p.qty * p.cost}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Servicing notes Remarks */}
                            {selectedMain.notes && (
                                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs space-y-1.5">
                                    <span className="font-bold text-slate-800 dark:text-white flex items-center gap-1.5"><ClipboardList className="w-4 h-4 text-slate-400" /> Servicing Diagnostics Notes</span>
                                    <p className="text-slate-550 dark:text-slate-400 leading-normal font-medium">{selectedMain.notes}</p>
                                </div>
                            )}

                            {/* Event Logs Timeline */}
                            <div className="space-y-3">
                                <h4 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">Garages Audit Event Log</h4>

                                <div className="relative pl-5 border-l border-slate-200 dark:border-slate-800 space-y-4 py-1">
                                    {selectedMain.timeline && selectedMain.timeline.map((ev, idx) => (
                                        <div key={idx} className="relative text-xs leading-normal">
                                            <div className="absolute left-[-25.5px] top-0.5 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-primary" />
                                            <div className="flex justify-between items-center text-[10px] text-slate-450 font-semibold">
                                                <span className="uppercase tracking-wide text-slate-800 dark:text-slate-208">{ev.status}</span>
                                                <span>{ev.date}</span>
                                            </div>
                                            <p className="text-slate-500 mt-0.5">{ev.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                )}
            </Drawer>

        </div>
    );
}
