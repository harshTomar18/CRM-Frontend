import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft, Star } from 'lucide-react';
import '../Employees/Employees.css';

const dummyRatings = [
    { id: 1, client: 'Acme Corp', rating: 5, feedback: 'Excellent service and support!', date: '2025-10-15' },
    { id: 2, client: 'Globex Inc', rating: 4, feedback: 'Great product, minor issues.', date: '2025-09-20' },
    { id: 3, client: 'Umbrella Corp', rating: 3, feedback: 'Needs improvement in response time.', date: '2025-11-05' },
];

export default function ClientRating() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Client', accessor: 'client' },
        {
            header: 'Rating',
            accessor: 'rating',
            render: (row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', fontWeight: 'bold' }}>
                    {row.rating} <Star size={14} fill="#f59e0b" />
                </div>
            )
        },
        { header: 'Feedback', accessor: 'feedback' },
        { header: 'Date', accessor: 'date' }
    ];

    return (
        <DashboardLayout>
            <div className="page-container">
                <button
                    onClick={() => navigate(-1)}
                    className="btn-back"
                >
                    <ArrowLeft size={18} /> Back
                </button>
                <Card title="Client Ratings & Feedback">
                    <Table columns={columns} data={dummyRatings} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
