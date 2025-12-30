import React, { useState } from 'react';
import QRCode from 'qrcode.react';
import { generateQRCode } from '../services/medicine';
import '../styles/QRGenerator.css';

const QRGenerator = () => {
  const [batchId, setBatchId] = useState('');
  const [qrTokens, setQrTokens] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleGenerateQR = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const tokens = [];
      for (let i = 0; i < quantity; i++) {
        const response = await generateQRCode(batchId);
        tokens.push(response.data.token);
      }
      setQrTokens(tokens);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate QR codes');
    } finally {
      setLoading(false);
    }
  };

  const downloadQRCode = (token) => {
    const element = document.getElementById(`qr-${token}`);
    const canvas = element.querySelector('canvas');
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = `qr-${token}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="qr-generator-container">
      <h2>Generate QR Codes</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleGenerateQR} className="qr-form">
        <div className="form-group">
          <label htmlFor="batchId">Batch ID *</label>
          <input
            type="number"
            id="batchId"
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
            required
            placeholder="Enter batch ID"
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity *</label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            min="1"
            max="100"
            required
          />
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Generating...' : 'Generate QR Codes'}
        </button>
      </form>

      {qrTokens.length > 0 && (
        <div className="qr-codes-display">
          <h3>Generated QR Codes ({qrTokens.length})</h3>
          <div className="qr-grid">
            {qrTokens.map((token) => (
              <div key={token} className="qr-item" id={`qr-${token}`}>
                <QRCode
                  value={token}
                  size={200}
                  level="H"
                  includeMargin={true}
                />
                <p className="token">{token.substring(0, 8)}...</p>
                <button
                  onClick={() => downloadQRCode(token)}
                  className="download-btn"
                >
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QRGenerator;
