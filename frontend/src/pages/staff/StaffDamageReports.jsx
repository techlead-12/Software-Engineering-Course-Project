import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { ShieldCheck, Wrench, AlertCircle } from 'lucide-react';

const StaffDamageReports = () => {
  const [reports, setReports] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('review');

  const [reportData, setReportData] = useState({ equipmentId: '', itemUniqueId: '', description: '' });

  const fetchData = async () => {
    try {
      const [reportsRes, eqRes] = await Promise.all([
        api.get('/damage'),
        api.get('/equipment')
      ]);
      setReports(reportsRes.data);
      setEquipment(eqRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.put(`/damage/${id}`, { status });
      fetchData();
    } catch (error) {
      alert('Error updating status');
    }
  };

  const handleReportDamage = async (e) => {
    e.preventDefault();
    try {
      await api.post('/damage', reportData);
      alert('Damage reported successfully');
      setReportData({ equipmentId: '', itemUniqueId: '', description: '' });
      setActiveTab('review');
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error reporting damage');
    }
  };

  const selectedEquipment = equipment.find(e => e._id === reportData.equipmentId);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="mb-6">
        <h2>Review Damage Reports</h2>
        <p>Review and verify damage reports submitted by students or staff.</p>
      </div>

      <div className="glass-card table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Reported By</th>
              <th>Equipment</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(report => (
              <tr key={report._id}>
                <td>{new Date(report.createdAt).toLocaleDateString()}</td>
                <td>{report.userId?.name}</td>
                <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                  {report.equipmentId?.name} <span className="text-secondary" style={{ fontSize: '0.8rem' }}>({report.itemUniqueId})</span>
                </td>
                <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{report.description}</td>
                <td>
                  <span className={`badge badge-${report.status === 'pending' ? 'danger' : report.status === 'verified' ? 'info' : 'success'}`}>
                    {report.status.toUpperCase()}
                  </span>
                </td>
                <td>
                  {report.status === 'pending' && (
                    <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }} onClick={() => handleStatusUpdate(report._id, 'verified')}>
                      <ShieldCheck size={14} /> Verify
                    </button>
                  )}
                  {report.status === 'verified' && (
                    <button className="btn btn-success" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }} onClick={() => handleStatusUpdate(report._id, 'resolved')}>
                      <Wrench size={14} /> Resolve
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-secondary py-4">No damage reports found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffDamageReports;
