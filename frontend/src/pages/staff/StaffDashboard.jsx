import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Package, ArrowRightLeft, AlertTriangle } from 'lucide-react';
import StatCard from '../../components/StatCard';

const StaffDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/logs/stats');
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="glass-card mt-4">Loading dashboard...</div>;

  return (
    <div>
      <div className="mb-6">
        <h2>Staff Workspace</h2>
        <p>Manage equipment issuing and returns</p>
      </div>

      <div className="grid-4 mb-6">
        <StatCard 
          title="Total Equipment" 
          value={stats?.totalUnits || 0} 
          icon={<Package size={24} />} 
          color="primary"
        />
        <StatCard 
          title="Currently Issued" 
          value={stats?.issuedUnits || 0} 
          icon={<ArrowRightLeft size={24} />} 
          color="warning"
        />
        <StatCard 
          title="Damaged Reports" 
          value={stats?.damagedCount || 0} 
          icon={<AlertTriangle size={24} />} 
          color="danger"
        />
      </div>

      <div className="glass-card">
        <h3>Quick Actions</h3>
        <p className="mb-4 text-sm">Select an action to continue</p>
        <div className="grid-2">
          <button className="btn btn-primary" style={{ padding: '2rem', fontSize: '1.2rem' }}>
            Issue Equipment
          </button>
          <button className="btn btn-secondary" style={{ padding: '2rem', fontSize: '1.2rem' }}>
            Process Return
          </button>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
