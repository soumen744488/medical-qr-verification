package com.medical.qr.service;

import com.medical.qr.dto.QRCodeResponse;
import com.medical.qr.dto.VerificationResponse;
import com.medical.qr.entity.Batch;
import com.medical.qr.entity.QRCode;
import com.medical.qr.entity.QRCodeStatus;
import com.medical.qr.entity.ScanLog;
import com.medical.qr.repository.QRCodeRepository;
import com.medical.qr.repository.ScanLogRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class QRCodeService {

    private final QRCodeRepository qrCodeRepository;
    private final ScanLogRepository scanLogRepository;
    private final BatchService batchService;
    private final MedicineService medicineService;

    public QRCodeService(QRCodeRepository qrCodeRepository, ScanLogRepository scanLogRepository, 
                         BatchService batchService, MedicineService medicineService) {
        this.qrCodeRepository = qrCodeRepository;
        this.scanLogRepository = scanLogRepository;
        this.batchService = batchService;
        this.medicineService = medicineService;
    }

    public QRCodeResponse generateQRCode(Long batchId) {
        Batch batch = batchService.getBatchById(batchId);

        QRCode qrCode = new QRCode();
        qrCode.setBatch(batch);
        qrCode.setToken(UUID.randomUUID().toString());
        qrCode.setStatus(QRCodeStatus.NEW);
        qrCode.setCreatedAt(LocalDateTime.now());

        qrCode = qrCodeRepository.save(qrCode);
        return new QRCodeResponse(qrCode.getToken());
    }

    public VerificationResponse verifyQRCode(String token) {
        QRCode qrCode = qrCodeRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid QR code"));

        // If already scanned, return warning with first scan time
        if (qrCode.getStatus() == QRCodeStatus.SCANNED) {
            return VerificationResponse.builder()
                    .status("ALREADY_SCANNED")
                    .message("This medicine has already been scanned")
                    .firstScanTime(qrCode.getFirstScannedAt())
                    .build();
        }

        // Mark as scanned
        qrCode.setStatus(QRCodeStatus.SCANNED);
        qrCode.setFirstScannedAt(LocalDateTime.now());
        qrCodeRepository.save(qrCode);

        // Log the scan
        ScanLog scanLog = new ScanLog();
        scanLog.setQrCode(qrCode);
        scanLog.setScanTime(LocalDateTime.now());
        scanLogRepository.save(scanLog);

        // Get medicine details
        var medicineDTO = medicineService.getMedicines().stream()
                .filter(m -> m.getId().equals(qrCode.getBatch().getMedicine().getId()))
                .findFirst()
                .orElse(null);

        return VerificationResponse.builder()
                .status("GENUINE")
                .message("Medicine is authentic and genuine")
                .medicine(medicineDTO)
                .build();
    }
}
