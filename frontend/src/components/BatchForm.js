import React, { useState, useEffect } from 'react';
import { addBatch, getMedicines } from '../services/medicine';
import '../styles/Forms.css';

const BatchForm = ({ onBatchAdded }) => {
  const [medicines, setMedicines] = useState([]);
  const [formData, setFormData] = useState({
    medicineId: '',
    batchNo: '',
    manufactureDate: '',
    expiryDate: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const response = await getMedicines();
      setMedicines(response.data);
    } catch (err) {
      console.error('Failed to fetch medicines:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await addBatch(formData);
      setSuccess('Batch created successfully!');
      setFormData({
        medicineId: '',
        batchNo: '',
        manufactureDate: '',
        expiryDate: '',
      });
      if (onBatchAdded) onBatchAdded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create batch');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Create Medicine Batch</h2>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="medicineId">Select Medicine *</label>
          <select
            id="medicineId"
            name="medicineId"
            value={formData.medicineId}
            onChange={handleChange}
            required
          >
            <option value="">Choose a medicine</option>
            {medicines.map((medicine) => (
              <option key={medicine.id} value={medicine.id}>
                {medicine.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="batchNo">Batch Number *</label>
          <input
            type="text"
            id="batchNo"
            name="batchNo"
            value={formData.batchNo}
            onChange={handleChange}
            required
            placeholder="e.g., BATCH001"
          />
        </div>

        <div className="form-group">
          <label htmlFor="manufactureDate">Manufacture Date *</label>
          <input
            type="date"
            id="manufactureDate"
            name="manufactureDate"
            value={formData.manufactureDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="expiryDate">Expiry Date *</label>
          <input
            type="date"
            id="expiryDate"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Create Batch'}
        </button>
      </form>
    </div>
  );
};

export default BatchForm;
