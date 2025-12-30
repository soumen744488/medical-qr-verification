package com.medical.qr.service;

import com.medical.qr.dto.BatchDTO;
import com.medical.qr.entity.Batch;
import com.medical.qr.entity.Medicine;
import com.medical.qr.repository.BatchRepository;
import com.medical.qr.repository.MedicineRepository;
import org.springframework.stereotype.Service;

@Service
public class BatchService {

    private final BatchRepository batchRepository;
    private final MedicineRepository medicineRepository;

    public BatchService(BatchRepository batchRepository, MedicineRepository medicineRepository) {
        this.batchRepository = batchRepository;
        this.medicineRepository = medicineRepository;
    }

    public Batch createBatch(BatchDTO batchDTO) {
        Medicine medicine = medicineRepository.findById(batchDTO.getMedicineId())
                .orElseThrow(() -> new RuntimeException("Medicine not found"));

        if (batchRepository.findByBatchNo(batchDTO.getBatchNo()).isPresent()) {
            throw new RuntimeException("Batch number already exists");
        }

        Batch batch = new Batch();
        batch.setMedicine(medicine);
        batch.setBatchNo(batchDTO.getBatchNo());
        batch.setManufactureDate(batchDTO.getManufactureDate());
        batch.setExpiryDate(batchDTO.getExpiryDate());

        return batchRepository.save(batch);
    }

    public Batch getBatchById(Long id) {
        return batchRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Batch not found"));
    }
}
