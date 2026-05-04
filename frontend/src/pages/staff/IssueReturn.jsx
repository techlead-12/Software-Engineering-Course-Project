import React, { useState, useEffect } from 'react';
import api from '../../api/axios';

const IssueReturn = () => {
  const [equipment, setEquipment] = useState([]);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  
  const [issueData, setIssueData] = useState({ studentId: '', equipmentId: '', itemUniqueId: '', expectedReturn: '' });

  const fetchData = async () => {
    try {
      const [eqRes, usrRes, txRes] = await Promise.all([
        api.get('/equipment'),
        api.get('/auth/users'),
        api.get('/transactions')
      ]);
      // Only show equipment models that have at least one available item
      setEquipment(eqRes.data.filter(e => e.availableQty > 0));
      setUsers(usrRes.data.filter(u => u.role === 'student'));
      setTransactions(txRes.data.filter(t => t.status === 'issued'));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleIssue = async (e) => {
    e.preventDefault();
    try {
      await api.post('/transactions/issue', issueData);
      alert('Equipment issued successfully');
      setIssueData({ studentId: '', equipmentId: '', itemUniqueId: '', expectedReturn: '' });
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error issuing equipment');
    }
  };

  const handleReturn = async (transactionId) => {
    try {
      await api.post('/transactions/return', { transactionId });
      alert('Equipment returned');
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error returning equipment');
    }
  };

  // Derived state to find available unique items for the selected equipment type
  const selectedEquipment = equipment.find(e => e._id === issueData.equipmentId);
  const availableItems = selectedEquipment ? selectedEquipment.items.filter(i => i.status === 'available') : [];

  return (
    <div>
      <h2 className="mb-6">Issue & Return Equipment</h2>
      
      <div className="grid-2">
        <div className="glass-card">
          <h3 className="mb-4">Issue Equipment</h3>
          <form onSubmit={handleIssue}>
            <div className="input-group">
              <label className="input-label">Select Student</label>
              <select className="input-field" required value={issueData.studentId} onChange={e => setIssueData({...issueData, studentId: e.target.value})}>
                <option value="">-- Select Student --</option>
                {users.map(u => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Select Equipment Type</label>
              <select className="input-field" required value={issueData.equipmentId} onChange={e => setIssueData({...issueData, equipmentId: e.target.value, itemUniqueId: ''})}>
                <option value="">-- Select Equipment --</option>
                {equipment.map(e => <option key={e._id} value={e._id}>{e.name} (Available: {e.availableQty})</option>)}
              </select>
            </div>
            
            {selectedEquipment && (
              <div className="input-group">
                <label className="input-label">Select Specific Unique Unit</label>
                <select className="input-field" required value={issueData.itemUniqueId} onChange={e => setIssueData({...issueData, itemUniqueId: e.target.value})}>
                  <option value="">-- Select Unit ID --</option>
                  {availableItems.map(item => (
                    <option key={item._id} value={item.uniqueId}>{item.uniqueId} (Condition: {item.condition})</option>
                  ))}
                </select>
              </div>
            )}

            <div className="input-group">
              <label className="input-label">Expected Return Date</label>
              <input type="date" className="input-field" required value={issueData.expectedReturn} onChange={e => setIssueData({...issueData, expectedReturn: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-primary w-full" disabled={!issueData.itemUniqueId}>Issue Item</button>
          </form>
        </div>

        <div className="glass-card">
          <h3 className="mb-4">Pending Returns</h3>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {transactions.length === 0 ? (
              <p className="text-secondary text-center">No active issues.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {transactions.map(tx => (
                  <div key={tx._id} className="p-3" style={{ background: 'rgba(15, 23, 42, 0.4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <div className="flex justify-between items-center mb-2">
                      <strong>{tx.equipmentId?.name} <span className="badge badge-info" style={{ marginLeft: '8px' }}>{tx.itemUniqueId}</span></strong>
                      <span className="text-xs text-secondary">Due: {new Date(tx.expectedReturn).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm mb-3">Issued to: {tx.studentId?.name}</p>
                    <button className="btn btn-secondary w-full" style={{ padding: '0.5rem' }} onClick={() => handleReturn(tx._id)}>
                      Process Return
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueReturn;
