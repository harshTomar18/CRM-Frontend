import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import StatCard from '../components/ui/StatCard';
import GradientStatCard from '../components/ui/GradientStatCard';
import {
    Users, Briefcase, Building2, FileText, BadgeIndianRupee,
    Calendar, FileCheck, Layers, PieChart, ChevronLeft, ChevronRight,
    TrendingUp, Bookmark, Diamond
} from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';
import './Calendar.css';

// Dummy Data
const userGrowthData = [
    { month: 'Jan', value: 300 },
    { month: 'Feb', value: 450 },
    { month: 'Mar', value: 300 },
    { month: 'Apr', value: 500 },
    { month: 'May', value: 350 },
    { month: 'Jun', value: 600 },
    { month: 'Jul', value: 400 },
    { month: 'Aug', value: 700 },
    { month: 'Sep', value: 500 },
    { month: 'Oct', value: 800 },
    { month: 'Nov', value: 600 },
    { month: 'Dec', value: 750 },
];

// Simple Calendar Component
const SimpleCalendar = () => {
    const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const currentDate = new Date();
    const currentDay = currentDate.getDate();

    // Generate dummy calendar days (simplified for UI)
    const calendarDays = [
        { day: '', id: 'e1' }, { day: '', id: 'e2' }, { day: 1, id: 1 }, { day: 2, id: 2 }, { day: 3, id: 3 },
        { day: 4, id: 4 }, { day: 5, id: 5 }, { day: 6, id: 6 }, { day: 7, id: 7 },
        { day: 8, id: 8 }, { day: 9, id: 9 }, { day: 10, id: 10 }, { day: 11, id: 11 }, { day: 12, id: 12 },
        { day: 13, id: 13 }, { day: 14, id: 14 }, { day: 15, id: 15 }, { day: 16, id: 16 }, { day: 17, id: 17 },
        { day: 18, id: 18 }, { day: 19, id: 19 }, { day: 20, id: 20 }, { day: 21, id: 21 },
        { day: 22, id: 22 }, { day: 23, id: 23 }, { day: 24, id: 24 }, { day: 25, id: 25 }, { day: 26, id: 26 },
        { day: 27, id: 27 }, { day: 28, id: 28 }, { day: 29, id: 29 }, { day: 30, id: 30 }, { day: 31, id: 31 }
    ];

    return (
        <Card className="calendar-card">
            <div className="calendar-header">
                <span className="calendar-title">January 2026</span>
                <div className="calendar-nav">
                    <button className="calendar-nav-btn"><ChevronLeft size={16} /></button>
                    <button className="calendar-nav-btn"><ChevronRight size={16} /></button>
                </div>
            </div>
            <div className="calendar-grid">
                {days.map(d => <div key={d} className="calendar-day-label">{d}</div>)}
                {calendarDays.map(item => (
                    <div
                        key={item.id}
                        className={`calendar-day ${item.day === 21 ? 'active' : ''} ${!item.day ? 'empty' : ''}`}
                    >
                        {item.day}
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default function Dashboard() {
    return (
        <DashboardLayout>
            <div className="dashboard-container">
                {/* Gradient Stats Grid - Top Section */}
                <div className="stats-grid mb-6" style={{ marginBottom: '1.5rem' }}>
                    <GradientStatCard
                        title="Weekly Sales"
                        value="$ 15,0000"
                        trendText="Increased by 60%"
                        variant="pink"
                        icon={<TrendingUp size={24} />}
                    />
                    <GradientStatCard
                        title="Weekly Orders"
                        value="45,6334"
                        trendText="Decreased by 10%"
                        variant="blue"
                        icon={<Bookmark size={24} />}
                    />
                    <GradientStatCard
                        title="Visitors Online"
                        value="95,5741"
                        trendText="Increased by 5%"
                        variant="green"
                        icon={<Diamond size={24} />}
                    />
                </div>

                <div className="stats-grid">
                    <div onClick={() => window.location.href = '/departments'} style={{ cursor: 'pointer' }}>
                        <StatCard label="Department" value="8" icon={<Building2 size={24} />} iconBg="#6366f1" />
                    </div >
                    <div>
                        <StatCard onClick={() => window.location.href = '/employees'} label="Employees" value="14" icon={<Users size={24} />} iconBg="#10b981" style={{ cursor: 'pointer' }} />
                    </div>
                    <StatCard onClick={() => window.location.href = '/clients'} label="Clients" value="1" icon={<Briefcase size={24} />} iconBg="#06b6d4" />

                    <StatCard onClick={() => window.location.href = '/calendar'} label="Calendar" value="3" icon={<Calendar size={24} />} iconBg="#f59e0b" />
                    <StatCard onClick={() => window.location.href = '/job-cards'} label="Job Cards" value="0" icon={<FileText size={24} />} iconBg="#f59e0b" />
                    <StatCard onClick={() => window.location.href = '/accounts'} label="Accounts" value="0" icon={<BadgeIndianRupee size={24} />} iconBg="#06b6d4" />

                    <div onClick={() => window.location.href = '/documents'} style={{ cursor: 'pointer' }}>
                        <StatCard label="Documents" value="0" icon={<FileCheck size={24} />} iconBg="#06b6d4" />
                    </div>
                    <div onClick={() => window.location.href = '/campaigns'} style={{ cursor: 'pointer' }}>
                        <StatCard label="Campaigns" value="0" icon={<Layers size={24} />} iconBg="#06b6d4" />
                    </div>
                    <div onClick={() => window.location.href = '/own-media'} style={{ cursor: 'pointer' }}>
                        <StatCard label="Own Media" value="0" icon={<PieChart size={24} />} iconBg="#f59e0b" />
                    </div>
                    <div onClick={() => window.location.href = '/salary'} style={{ cursor: 'pointer' }}>
                        <StatCard label="Salary" value="0" icon={<BadgeIndianRupee size={24} />} iconBg="#10b981" />
                    </div>
                </div>

                {/* Charts & Calendar Grid */}
                <div className="charts-section">
                    <div className="main-chart-wrapper">
                        <Card title="Company Growth">
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={userGrowthData}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        />
                                        <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>
                    </div>
                    {/* Side Calendar */}
                    <div className="side-calendar-wrapper">
                        <SimpleCalendar />
                    </div>
                </div>

                {/* Current Activity Section */}
                <div>
                    <h3 className="section-title">Current Activity</h3>
                    <div className="activity-grid">
                        <div className="activity-card-placeholder">
                            Current Activity
                        </div>
                        <div className="activity-card-placeholder">
                            Current Activity
                        </div>
                        <div className="activity-card-placeholder">
                            Current Activity
                        </div>
                    </div>
                </div>

                {/* Bottom Stats Section */}
                <div className="bottom-stats-grid">
                    <StatCard label="Activity User" value="3300" icon={<Users size={24} />} iconBg="#6366f1" trend="+40%" />
                    <StatCard label="Notes" value="6600" icon={<FileText size={24} />} iconBg="#6366f1" trend="+30%" />
                    <StatCard label="Themes" value="9900" icon={<Layers size={24} />} iconBg="#6366f1" trend="+60%" />
                </div>
            </div>
        </DashboardLayout>
    );
}
