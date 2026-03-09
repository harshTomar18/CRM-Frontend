import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { FileText, Upload, Eye, Trash2, ArrowLeft } from 'lucide-react';

const dummyDocuments = [
    { id: 1, employee: 'Alice Johnson', docName: 'Resume.pdf', type: 'PDF', uploadDate: '2025-10-15', status: 'Verified' },
    { id: 2, employee: 'Bob Smith', docName: 'Contract.docx', type: 'Word', uploadDate: '2025-09-01', status: 'Pending' },
    { id: 3, employee: 'Charlie Brown', docName: 'ID_Card.jpg', type: 'Image', uploadDate: '2025-11-20', status: 'Verified' },
];

export default function EmployeeDocuments() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Employee', accessor: 'employee' },
        { header: 'Document Name', accessor: 'docName' },
        { header: 'Type', accessor: 'type' },
        { header: 'Upload Date', accessor: 'uploadDate' },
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
                    <button className="icon-btn view" title="View"><Eye size={18} /></button>
                    <button className="icon-btn delete" title="Delete"><Trash2 size={18} /></button>
                </div>
            )
        }
    ];

    const UploadAction = (
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Upload size={18} /> Upload New
        </button>
    );

    return (
        <DashboardLayout>
            <div className="page-container">
                <button
                    onClick={() => navigate(-1)}
                    className="btn-back"
                >
                    <ArrowLeft size={18} /> Back
                </button>
                <Card title="Employee Documents" action={UploadAction}>
                    <Table columns={columns} data={dummyDocuments} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
