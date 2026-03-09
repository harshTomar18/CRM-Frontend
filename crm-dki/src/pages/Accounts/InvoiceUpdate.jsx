import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft, Download, Send } from 'lucide-react';
import './Accounts.css';

const dummyInvoices = [
    { id: 1, invoiceId: 'INV-2024-001', client: 'Acme Corp', amount: '$5,000', dueDate: '2026-02-01', status: 'Unpaid' },
    { id: 2, invoiceId: 'INV-2024-002', client: 'Globex Inc', amount: '$2,500', dueDate: '2026-01-15', status: 'Paid' },
    { id: 3, invoiceId: 'INV-2024-003', client: 'Soylent Corp', amount: '$8,000', dueDate: '2026-02-10', status: 'Sent' },
];

export default function InvoiceUpdate() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Invoice ID', accessor: 'invoiceId' },
        { header: 'Client', accessor: 'client' },
        { header: 'Amount', accessor: 'amount' },
        { header: 'Due Date', accessor: 'dueDate' },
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
                    <button className="icon-btn" title="Download"><Download size={16} /></button>
                    <button className="icon-btn edit" title="Send Reminder"><Send size={16} /></button>
                </div>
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
                <Card title="Invoice Management">
                    <Table columns={columns} data={dummyInvoices} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
