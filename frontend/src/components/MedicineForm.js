import React, { useState } from 'react';
import { addMedicine } from '../services/medicine';
import '../styles/Forms.css';

const MedicineForm = ({ onMedicineAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    composition: '',
    dosage: '',
    instructions: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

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
      await addMedicine(formData);
      setSuccess('Medicine added successfully!');
      setFormData({
        name: '',
        composition: '',
        dosage: '',
        instructions: '',
      });
      if (onMedicineAdded) onMedicineAdded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add medicine');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Medicine</h2>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Medicine Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="e.g., Aspirin"
          />
        </div>

        <div className="form-group">
          <label htmlFor="composition">Composition *</label>
          <textarea
            id="composition"
            name="composition"
            value={formData.composition}
            onChange={handleChange}
            required
            placeholder="e.g., 500mg Acetylsalicylic Acid"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="dosage">Dosage *</label>
          <input
            type="text"
            id="dosage"
            name="dosage"
            value={formData.dosage}
            onChange={handleChange}
            required
            placeholder="e.g., 1 tablet twice daily"
          />
        </div>

        <div className="form-group">
          <label htmlFor="instructions">Instructions *</label>
          <textarea
            id="instructions"
            name="instructions"
            value={formData.instructions}
            onChange={handleChange}
            required
            placeholder="Usage instructions and warnings"
            rows="4"
          />
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Adding...' : 'Add Medicine'}
        </button>
      </form>
    </div>
  );
};

export default MedicineForm;
