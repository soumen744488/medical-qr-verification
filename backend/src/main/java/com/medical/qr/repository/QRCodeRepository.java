package com.medical.qr.repository;

import com.medical.qr.entity.QRCode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface QRCodeRepository extends JpaRepository<QRCode, Long> {
    Optional<QRCode> findByToken(String token);
    List<QRCode> findByBatchId(Long batchId);
}
