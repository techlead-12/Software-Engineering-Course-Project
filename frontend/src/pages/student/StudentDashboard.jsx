import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Package, Clock, AlertTriangle } from 'lucide-react';
import StatCard from '../../components/StatCard';
import { format } from 'date-fns';

const StudentDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyItems = async () => {
      try {
        const { data } = await api.get('/transactions/student/me'); // using me isn't implemented exactly, but backend uses JWT _id so it ignores the param
        setTransactions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyItems();
  }, []);

  const activeItems = transactions.filter(t => t.status === 'issued' || t.status === 'overdue');

  if (loading) return <div className="glass-card mt-4">Loading...</div>;

  return (
    <div>
      <div className="mb-6">
        <h2>My Equipment</h2>
        <p>Track your borrowed items and returns</p>
      </div>

      <div className="grid-2 mb-6">
        <StatCard 
          title="Currently Borrowed" 
          value={activeItems.length} 
          icon={<Package size={24} />} 
          color="primary"
        />
        <StatCard 
          title="Total History" 
          value={transactions.length} 
          icon={<Clock size={24} />} 
          color="success"
        />
      </div>

      <div className="glass-card animate-fade-in">
        <h3 className="mb-4">Currently Borrowed Items</h3>
        
        {activeItems.length === 0 ? (
          <div className="text-center py-8 text-secondary">
            <Package size={48} className="mx-auto mb-4" style={{ opacity: 0.5 }} />
            <p>You have no items currently borrowed.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Equipment</th>
                  <th>Issue Date</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {activeItems.map((tx) => {
                  const isOverdue = new Date(tx.expectedReturn) < new Date();
                  return (
                    <tr key={tx._id}>
                      <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                        {tx.equipmentId?.name} <span className="text-secondary" style={{ fontSize: '0.8rem' }}>({tx.itemUniqueId})</span>
                      </td>
                      <td>{format(new Date(tx.issueDate), 'MMM dd, yyyy')}</td>
                      <td style={{ color: isOverdue ? 'var(--danger)' : 'inherit' }}>
                        {format(new Date(tx.expectedReturn), 'MMM dd, yyyy')}
                      </td>
                      <td>
                        <span className={`badge ${isOverdue ? 'badge-danger' : 'badge-info'}`}>
                          {isOverdue ? 'OVERDUE' : 'ACTIVE'}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
                          <AlertTriangle size={14} /> Report Damage
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
