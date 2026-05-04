import React, { useState, useEffect } from 'react';
import api from '../../api/axios';

const StudentReportDamage = () => {
  const [transactions, setTransactions] = useState([]);
  const [formData, setFormData] = useState({ equipmentId: '', itemUniqueId: '', description: '' });

  useEffect(() => {
    const fetchMyItems = async () => {
      try {
        const { data } = await api.get('/transactions/student/me');
        // Only allow reporting damage on currently issued items
        setTransactions(data.filter(tx => tx.status === 'issued'));
      } catch (error) {
        console.error(error);
      }
    };
    fetchMyItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/damage', formData);
      alert('Damage report submitted successfully');
      setFormData({ equipmentId: '', itemUniqueId: '', description: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Error submitting report');
    }
  };

  return (
    <div>
      <h2 className="mb-6">Report Equipment Damage</h2>

      <div className="glass-card" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Select Equipment</label>
            <select 
              className="input-field" 
              required 
              value={formData.itemUniqueId} 
              onChange={e => {
                const selectedTx = transactions.find(tx => tx.itemUniqueId === e.target.value);
                setFormData({
                  ...formData,
                  itemUniqueId: selectedTx ? selectedTx.itemUniqueId : '',
                  equipmentId: selectedTx ? selectedTx.equipmentId._id : ''
                });
              }}
            >
              <option value="">-- Select an item you currently have --</option>
              {transactions.map(tx => (
                <option key={tx._id} value={tx.itemUniqueId}>
                  {tx.equipmentId?.name} ({tx.itemUniqueId})
                </option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label className="input-label">Describe the damage</label>
            <textarea 
              className="input-field" 
              rows="5" 
              required 
              placeholder="Please provide details about what is broken or not working..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-danger">Submit Report</button>
        </form>
      </div>
    </div>
  );
};

export default StudentReportDamage;
