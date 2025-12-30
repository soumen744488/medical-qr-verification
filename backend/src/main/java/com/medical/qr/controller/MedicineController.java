package com.medical.qr.controller;

import com.medical.qr.dto.MedicineDTO;
import com.medical.qr.entity.Medicine;
import com.medical.qr.service.MedicineService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/medicines")
@CrossOrigin(origins = "*", maxAge = 3600)
public class MedicineController {

    private final MedicineService medicineService;

    public MedicineController(MedicineService medicineService) {
        this.medicineService = medicineService;
    }

    @PostMapping
    public ResponseEntity<Medicine> addMedicine(@RequestBody MedicineDTO medicineDTO) {
        try {
            Medicine medicine = medicineService.addMedicine(medicineDTO);
            return ResponseEntity.ok(medicine);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping
    public ResponseEntity<List<MedicineDTO>> getMedicines() {
        try {
            List<MedicineDTO> medicines = medicineService.getMedicines();
            return ResponseEntity.ok(medicines);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
