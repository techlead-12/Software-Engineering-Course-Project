import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Plus, Trash2, List } from 'lucide-react';

const ManageEquipment = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewItemsModal, setViewItemsModal] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', prefix: '', category: '', quantity: 1, condition: 'good', description: ''
  });

  const fetchEquipment = async () => {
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
    fetchEquipment();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/equipment', formData);
      setIsModalOpen(false);
      fetchEquipment();
      setFormData({ name: '', prefix: '', category: '', quantity: 1, condition: 'good', description: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Error adding equipment');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this entire equipment group and all its items?')) {
      try {
        await api.delete(`/equipment/${id}`);
        fetchEquipment();
      } catch (error) {
        alert('Error deleting equipment');
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2>Manage Equipment</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Add Equipment Group
        </button>
      </div>

      <div className="glass-card table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Model Name</th>
              <th>Category</th>
              <th>Total Qty</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {equipment.map(item => (
              <tr key={item._id}>
                <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.totalQty}</td>
                <td>{item.availableQty}</td>
                <td>
                  <div className="flex gap-2">
                    <button className="btn btn-secondary" style={{ padding: '0.5rem' }} onClick={() => setViewItemsModal(item)} title="View Individual Items"><List size={14} /></button>
                    <button className="btn btn-danger" style={{ padding: '0.5rem' }} onClick={() => handleDelete(item._id)}><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Equipment Modal */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '500px' }}>
            <h3 className="mb-4">Add Equipment Group</h3>
            <p className="text-sm text-secondary mb-4">This will generate a series of unique items automatically based on the prefix and quantity you provide.</p>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">Equipment Model Name</label>
                <input type="text" className="input-field" placeholder="e.g. MacOs" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid-2">
                <div className="input-group">
                  <label className="input-label">ID Prefix</label>
                  <input type="text" className="input-field" placeholder="e.g. MAC" required value={formData.prefix} onChange={(e) => setFormData({...formData, prefix: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Category</label>
                  <input type="text" className="input-field" placeholder="e.g. Electronics" required value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
                </div>
              </div>
              <div className="grid-2">
                <div className="input-group">
                  <label className="input-label">Quantity to Generate</label>
                  <input type="number" min="1" className="input-field" required value={formData.quantity} onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})} />
                </div>
                <div className="input-group">
                  <label className="input-label">Initial Condition</label>
                  <select className="input-field" value={formData.condition} onChange={(e) => setFormData({...formData, condition: e.target.value})}>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="damaged">Damaged</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Generate Items</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Items Modal */}
      {viewItemsModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '600px', maxHeight: '80vh', overflowY: 'auto' }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="m-0">Unique Items: {viewItemsModal.name}</h3>
              <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem' }} onClick={() => setViewItemsModal(null)}>Close</button>
            </div>
            
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Unique ID</th>
                    <th>Status</th>
                    <th>Condition</th>
                  </tr>
                </thead>
                <tbody>
                  {viewItemsModal.items.map(item => (
                    <tr key={item._id}>
                      <td style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>{item.uniqueId}</td>
                      <td>
                        <span className={`badge badge-${item.status === 'available' ? 'success' : item.status === 'issued' ? 'info' : 'danger'}`}>
                          {item.status.toUpperCase()}
                        </span>
                      </td>
                      <td>{item.condition}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageEquipment;
