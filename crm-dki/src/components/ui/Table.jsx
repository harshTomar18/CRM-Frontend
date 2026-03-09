import React from 'react';
import './Table.css';

export default function Table({ columns, data }) {
    return (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr className="table-header-row">
                        {columns.map((col, idx) => (
                            <th key={idx} className="table-header-cell">
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIdx) => (
                        <tr key={rowIdx} className="table-row">
                            {columns.map((col, colIdx) => (
                                <td key={colIdx} className="table-cell">
                                    {col.render ? col.render(row) : row[col.accessor]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
