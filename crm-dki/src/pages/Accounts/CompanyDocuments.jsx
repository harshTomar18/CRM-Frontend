import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft, FileText, Download } from 'lucide-react';
import './Accounts.css';

const dummyDocs = [
    { id: 1, name: 'Financial Report 2025', type: 'PDF', date: '2025-12-31', size: '2.5 MB' },
    { id: 2, name: 'Tax Filings Q4', type: 'PDF', date: '2026-01-15', size: '1.2 MB' },
    { id: 3, name: 'Employee Contracts Template', type: 'DOCX', date: '2025-06-01', size: '500 KB' },
];

export default function CompanyDocuments() {
    const navigate = useNavigate();

    const columns = [
        {
            header: 'Document Name',
            accessor: 'name',
            render: (row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileText size={16} color="var(--primary)" />
                    {row.name}
                </div>
            )
        },
        { header: 'Type', accessor: 'type' },
        { header: 'Upload Date', accessor: 'date' },
        { header: 'Size', accessor: 'size' },
        {
            header: 'Actions',
            render: () => (
                <button className="icon-btn view" style={{ gap: '4px' }}>
                    <Download size={14} /> Download
                </button>
            )
        }
    ];

    return (
        <DashboardLayout>
            <div className="accounts-container">
                <button
                    onClick={() => navigate(-1)}
                    className="btn-back"
                >
                    <ArrowLeft size={18} /> Back
                </button>
                <Card title="Company Documents Repository">
                    <Table columns={columns} data={dummyDocs} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
