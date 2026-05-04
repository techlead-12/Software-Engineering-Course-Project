import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import StatCard from '../../components/StatCard';
import { Package, Users, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/logs/stats');
        setStats(data);
      } catch (err) {
        setError('Failed to load dashboard statistics.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="glass-card mt-4">Loading dashboard...</div>;
  if (error) return <div className="badge badge-danger p-4">{error}</div>;

  const chartData = [
    { name: 'Available', value: stats.availableUnits, color: 'var(--success)' },
    { name: 'Issued', value: stats.issuedUnits, color: 'var(--accent-primary)' },
    { name: 'Damaged', value: stats.damagedCount, color: 'var(--danger)' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2>System Overview</h2>
          <p>Real-time laboratory equipment statistics</p>
        </div>
      </div>

      <div className="grid-4 mb-6">
        <StatCard 
          title="Total Units" 
          value={stats.totalUnits} 
          icon={<Package size={24} />} 
          color="primary"
        />
        <StatCard 
          title="Available Now" 
          value={stats.availableUnits} 
          icon={<CheckCircle size={24} />} 
          color="success"
        />
        <StatCard 
          title="Damaged Items" 
          value={stats.damagedCount} 
          icon={<AlertTriangle size={24} />} 
          color="danger"
        />
        <StatCard 
          title="Total Users" 
          value={stats.userCount} 
          icon={<Users size={24} />} 
          color="warning"
        />
      </div>

      <div className="grid-2">
        <div className="glass-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h3 className="mb-4 text-lg">Equipment Distribution</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg m-0">Recent Activity</h3>
            <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>View All</button>
          </div>
          
          <div className="flex flex-col gap-4">
            {stats.recentActivity.transactions.map((tx, idx) => (
              <div key={`tx-${idx}`} className="flex items-center gap-4" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)' }}>
                  <Clock size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: 500, color: 'var(--text-primary)' }}>
                    {tx.studentId?.name} {tx.status === 'issued' ? 'borrowed' : 'returned'} {tx.equipmentId?.name} ({tx.itemUniqueId})
                  </p>
                  <p style={{ margin: 0, fontSize: '0.8rem' }}>
                    {new Date(tx.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className={`badge ${tx.status === 'issued' ? 'badge-info' : 'badge-success'}`}>
                  {tx.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
