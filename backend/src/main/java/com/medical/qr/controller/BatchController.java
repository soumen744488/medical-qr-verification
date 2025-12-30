package com.medical.qr.controller;

import com.medical.qr.dto.BatchDTO;
import com.medical.qr.entity.Batch;
import com.medical.qr.service.BatchService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/batches")
@CrossOrigin(origins = "*", maxAge = 3600)
public class BatchController {

    private final BatchService batchService;

    public BatchController(BatchService batchService) {
        this.batchService = batchService;
    }

    @PostMapping
    public ResponseEntity<Batch> createBatch(@RequestBody BatchDTO batchDTO) {
        try {
            Batch batch = batchService.createBatch(batchDTO);
            return ResponseEntity.ok(batch);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Batch> getBatch(@PathVariable Long id) {
        try {
            Batch batch = batchService.getBatchById(id);
            return ResponseEntity.ok(batch);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
