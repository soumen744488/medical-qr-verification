import api from './api';

// Medicine APIs
export const addMedicine = (medicineData) => {
  return api.post('/api/medicines', medicineData);
};

export const getMedicines = () => {
  return api.get('/api/medicines');
};

// Batch APIs
export const addBatch = (batchData) => {
  return api.post('/api/batches', batchData);
};

// QR Code APIs
export const generateQRCode = (batchId) => {
  return api.post(`/api/qrcode/${batchId}`);
};

export const verifyQRCode = (token) => {
  return api.get(`/api/verify/${token}`);
};
