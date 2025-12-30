package com.medical.qr.controller;

import com.medical.qr.dto.QRCodeResponse;
import com.medical.qr.dto.VerificationResponse;
import com.medical.qr.service.QRCodeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*", maxAge = 3600)
public class VerificationController {

    private final QRCodeService qrCodeService;

    public VerificationController(QRCodeService qrCodeService) {
        this.qrCodeService = qrCodeService;
    }

    @PostMapping("/qrcode/{batchId}")
    public ResponseEntity<QRCodeResponse> generateQRCode(@PathVariable Long batchId) {
        try {
            QRCodeResponse response = qrCodeService.generateQRCode(batchId);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/verify/{token}")
    public ResponseEntity<VerificationResponse> verifyQRCode(@PathVariable String token) {
        try {
            VerificationResponse response = qrCodeService.verifyQRCode(token);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(
                    VerificationResponse.builder()
                            .status("FAKE")
                            .message(e.getMessage())
                            .build()
            );
        }
    }
}
