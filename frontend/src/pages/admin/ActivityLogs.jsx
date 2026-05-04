import React, { useState, useEffect } from 'react';
import api from '../../api/axios';

const ActivityLogs = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const { data } = await api.get('/transactions');
        setTransactions(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="mb-6">
        <h2>Activity Logs</h2>
        <p>Complete history of equipment transactions</p>
      </div>

      <div className="glass-card table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Student</th>
              <th>Equipment</th>
              <th>Issued By</th>
              <th>Status</th>
              <th>Expected Return</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx._id}>
                <td>{new Date(tx.createdAt).toLocaleString()}</td>
                <td>{tx.studentId?.name}</td>
                <td>
                  {tx.equipmentId?.name} 
                  <span className="badge badge-info" style={{ marginLeft: '8px' }}>{tx.itemUniqueId}</span>
                </td>
                <td>{tx.issuedBy?.name}</td>
                <td>
                  <span className={`badge badge-${tx.status === 'issued' ? 'info' : tx.status === 'returned' ? 'success' : 'danger'}`}>
                    {tx.status}
                  </span>
                </td>
                <td>{new Date(tx.expectedReturn).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogs;
