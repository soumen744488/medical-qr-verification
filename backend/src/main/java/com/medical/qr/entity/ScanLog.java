package com.medical.qr.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "scan_log")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ScanLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "qr_id", nullable = false)
    private QRCode qrCode;

    @Column(name = "scan_time", nullable = false)
    private LocalDateTime scanTime;

    @Column(name = "device_id")
    private String deviceId;

    @PrePersist
    protected void onCreate() {
        scanTime = LocalDateTime.now();
    }
}
