import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';

const AdminDamageReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      const { data } = await api.get('/damage');
      setReports(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="mb-6">
        <h2>System-Wide Damage Reports</h2>
        <p>Comprehensive view of all reported equipment damages across the system.</p>
      </div>

      <div className="glass-card table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Report Date</th>
              <th>Reported By</th>
              <th>Equipment Unit</th>
              <th>Description</th>
              <th>Status</th>
              <th>Verified By</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(report => (
              <tr key={report._id}>
                <td>{new Date(report.createdAt).toLocaleDateString()}</td>
                <td>
                  <div className="flex flex-col">
                    <span style={{ fontWeight: 500 }}>{report.userId?.name}</span>
                    <span className="text-secondary" style={{ fontSize: '0.8rem' }}>{report.userId?.email}</span>
                  </div>
                </td>
                <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                  {report.equipmentId?.name} 
                  <span className="badge badge-info" style={{ marginLeft: '8px' }}>{report.itemUniqueId}</span>
                </td>
                <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{report.description}</td>
                <td>
                  <span className={`badge badge-${report.status === 'pending' ? 'danger' : report.status === 'verified' ? 'info' : 'success'}`}>
                    {report.status === 'pending' && <AlertTriangle size={12} className="mr-1" style={{ display: 'inline' }}/>}
                    {report.status === 'verified' && <ShieldAlert size={12} className="mr-1" style={{ display: 'inline' }}/>}
                    {report.status === 'resolved' && <CheckCircle size={12} className="mr-1" style={{ display: 'inline' }}/>}
                    {report.status.toUpperCase()}
                  </span>
                </td>
                <td>{report.verifiedBy ? report.verifiedBy.name : '-'}</td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-secondary py-4">No damage reports found in the system.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDamageReports;
