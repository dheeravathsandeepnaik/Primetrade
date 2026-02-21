import React from 'react';
import { ListTodo, Clock, CheckCircle } from 'lucide-react';

export default function Stats({ total, pending, completed }) {
    return (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Overview</h1>
                <p className="text-gray-500 font-medium">You have {pending} tasks pending for today.</p>
            </div>

            <div className="flex items-center gap-4">
                <StatCard icon={<ListTodo size={18} />} label="Total" value={total} color="blue" />
                <StatCard icon={<Clock size={18} />} label="Pending" value={pending} color="amber" />
                <StatCard icon={<CheckCircle size={18} />} label="Done" value={completed} color="green" />
            </div>
        </div>
    );
}

function StatCard({ icon, label, value, color }) {
    const colors = {
        blue: "bg-blue-50 text-blue-600",
        amber: "bg-amber-50 text-amber-600",
        green: "bg-green-50 text-green-600"
    };

    return (
        <div className="px-4 py-2 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg ${colors[color]} flex items-center justify-center`}>
                {icon}
            </div>
            <div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider leading-none">{label}</p>
                <p className="text-lg font-bold text-gray-900">{value}</p>
            </div>
        </div>
    );
}
