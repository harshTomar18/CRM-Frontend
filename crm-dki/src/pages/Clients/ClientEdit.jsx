import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft, Pencil } from 'lucide-react';
import '../Employees/Employees.css';

const dummyClients = [
    { id: 1, name: 'Acme Corp', contact: 'John Doe', email: 'john@acme.com', location: 'New York' },
    { id: 2, name: 'Globex Inc', contact: 'Jane Smith', email: 'jane@globex.com', location: 'London' },
    { id: 3, name: 'Soylent Corp', contact: 'Adam Jensen', email: 'adam@soylent.com', location: 'Detroit' },
];

export default function ClientEdit() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Client Name', accessor: 'name' },
        { header: 'Contact', accessor: 'contact' },
        { header: 'Email', accessor: 'email' },
        { header: 'Location', accessor: 'location' },
        {
            header: 'Actions',
            render: () => (
                <div className="action-buttons">
                    <button className="icon-btn edit" title="Edit Client">
                        <Pencil size={16} /> Edit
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
                <Card title="Update & Edit Client Details">
                    <div className="info-banner" style={{ background: '#f0f9ff', borderLeft: '4px solid #0ea5e9', padding: '1rem', marginBottom: '1.5rem', borderRadius: '4px' }}>
                        <p style={{ margin: 0, color: '#0369a1' }}>Select a client to update their information.</p>
                    </div>
                    <Table columns={columns} data={dummyClients} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
