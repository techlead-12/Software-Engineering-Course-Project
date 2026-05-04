import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { AlertCircle } from 'lucide-react';

const StaffReportDamage = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState({ equipmentId: '', itemUniqueId: '', description: '' });

  const fetchData = async () => {
    try {
      const { data } = await api.get('/equipment');
      setEquipment(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleReportDamage = async (e) => {
    e.preventDefault();
    try {
      await api.post('/damage', reportData);
      alert('Damage reported successfully');
      setReportData({ equipmentId: '', itemUniqueId: '', description: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Error reporting damage');
    }
  };

  const selectedEquipment = equipment.find(e => e._id === reportData.equipmentId);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="mb-6 flex items-center gap-2"><AlertCircle className="text-danger" /> Report Equipment Damage</h2>
      <p className="mb-6 text-secondary">Report damage for any equipment currently in the laboratory.</p>

      <div className="glass-card" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleReportDamage}>
          <div className="input-group">
            <label className="input-label">Select Equipment Category</label>
            <select className="input-field" required value={reportData.equipmentId} onChange={e => setReportData({...reportData, equipmentId: e.target.value, itemUniqueId: ''})}>
              <option value="">-- Select Category --</option>
              {equipment.map(e => <option key={e._id} value={e._id}>{e.name}</option>)}
            </select>
          </div>
          
          {selectedEquipment && (
            <div className="input-group">
              <label className="input-label">Select Specific Damaged Unit</label>
              <select className="input-field" required value={reportData.itemUniqueId} onChange={e => setReportData({...reportData, itemUniqueId: e.target.value})}>
                <option value="">-- Select Unit ID --</option>
                {selectedEquipment.items.map(item => (
                  <option key={item._id} value={item.uniqueId}>{item.uniqueId} (Condition: {item.condition})</option>
                ))}
              </select>
            </div>
          )}

          <div className="input-group">
            <label className="input-label">Damage Description</label>
            <textarea 
              className="input-field" 
              rows="5" 
              required 
              placeholder="Describe exactly what is damaged..."
              value={reportData.description} 
              onChange={e => setReportData({...reportData, description: e.target.value})}
            />
          </div>
          <button type="submit" className="btn btn-danger w-full">Submit Report</button>
        </form>
      </div>
    </div>
  );
};

export default StaffReportDamage;
