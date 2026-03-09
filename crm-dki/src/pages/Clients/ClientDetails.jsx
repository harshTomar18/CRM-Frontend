import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft, Eye } from 'lucide-react';
import '../Employees/Employees.css'; // Reusing styling

const dummyClients = [
    { id: 1, name: 'Acme Corp', contact: 'John Doe', email: 'john@acme.com', status: 'Active', industry: 'Tech' },
    { id: 2, name: 'Globex Inc', contact: 'Jane Smith', email: 'jane@globex.com', status: 'Active', industry: 'Logistics' },
    { id: 3, name: 'Soylent Corp', contact: 'Adam Jensen', email: 'adam@soylent.com', status: 'Inactive', industry: 'Food' },
    { id: 4, name: 'Umbrella Corp', contact: 'Albert Wesker', email: 'albert@umbrella.com', status: 'Active', industry: 'Pharma' },
];

export default function ClientDetails() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Client Name', accessor: 'name' },
        { header: 'Contact Person', accessor: 'contact' },
        { header: 'Email', accessor: 'email' },
        { header: 'Industry', accessor: 'industry' },
        {
            header: 'Status',
            accessor: 'status',
            render: (row) => (
                <span className={`status-badge status-${row.status.toLowerCase()}`}>
                    {row.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: () => (
                <div className="action-buttons">
                    <button className="icon-btn view" title="View Profile">
                        <Eye size={16} /> View
                    </button>
                </div>
            )
        }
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
                <Card title="Client Details">
                    <Table columns={columns} data={dummyClients} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
