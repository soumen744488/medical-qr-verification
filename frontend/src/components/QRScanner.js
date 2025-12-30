import React, { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { verifyQRCode } from '../services/medicine';
import '../styles/QRScanner.css';

const QRScanner = () => {
  const scannerRef = useRef(null);
  const [isScanning, setIsScanning] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isScanning) return;

    const scanner = new Html5QrcodeScanner('qr-scanner', {
      fps: 10,
      qrbox: 250,
    });

    scanner.render(onScanSuccess, onScanError);

    return () => {
      scanner.clear();
    };
  }, [isScanning]);

  const onScanSuccess = async (decodedText) => {
    setLoading(true);
    setError('');
    setVerificationResult(null);

    try {
      const response = await verifyQRCode(decodedText);
      setVerificationResult(response.data);
      setIsScanning(false);
    } catch (err) {
      const result = err.response?.data || {};
      setVerificationResult({
        status: result.status || 'FAKE',
        message: result.message || 'Invalid QR code',
      });
    } finally {
      setLoading(false);
    }
  };

  const onScanError = (error) => {
    // Silent error handling - expected for continuous scanning
    console.log('Scan error:', error);
  };

  const toggleScanning = () => {
    setIsScanning(!isScanning);
    setVerificationResult(null);
    setError('');
  };

  const getResultClass = (status) => {
    if (status === 'GENUINE') return 'result-genuine';
    if (status === 'ALREADY_SCANNED') return 'result-already-scanned';
    return 'result-fake';
  };

  return (
    <div className="qr-scanner-container">
      <h2>Verify Medicine Authenticity</h2>

      {!isScanning && !verificationResult && (
        <button onClick={toggleScanning} className="start-scan-btn">
          Start Scanning
        </button>
      )}

      {isScanning && (
        <div className="scanner-section">
          <div id="qr-scanner"></div>
          <button onClick={toggleScanning} className="stop-scan-btn">
            Stop Scanning
          </button>
          {loading && <p className="loading">Verifying...</p>}
        </div>
      )}

      {verificationResult && (
        <div className={`verification-result ${getResultClass(verificationResult.status)}`}>
          <h3>Verification Result</h3>

          <div className="result-status">
            <span className="status-badge">{verificationResult.status}</span>
          </div>

          {verificationResult.status === 'GENUINE' && (
            <div className="result-details genuine">
              <p className="checkmark">✓</p>
              <h4>Genuine Medicine</h4>
              <p>This medicine is authentic and has not been scanned before.</p>
              {verificationResult.medicine && (
                <div className="medicine-info">
                  <p><strong>Medicine:</strong> {verificationResult.medicine.name}</p>
                  <p><strong>Dosage:</strong> {verificationResult.medicine.dosage}</p>
                </div>
              )}
            </div>
          )}

          {verificationResult.status === 'ALREADY_SCANNED' && (
            <div className="result-details warning">
              <p className="warning-icon">⚠</p>
              <h4>Already Scanned</h4>
              <p>This medicine has already been scanned once.</p>
              <p className="scan-info">
                <strong>First Scan:</strong> {new Date(verificationResult.firstScanTime).toLocaleString()}
              </p>
            </div>
          )}

          {verificationResult.status === 'FAKE' && (
            <div className="result-details fake">
              <p className="x-mark">✕</p>
              <h4>Counterfeit Medicine</h4>
              <p>This QR code is invalid or has been copied. Do not consume this medicine.</p>
            </div>
          )}

          <button onClick={toggleScanning} className="scan-again-btn">
            Scan Another Medicine
          </button>
        </div>
      )}
    </div>
  );
};

export default QRScanner;
