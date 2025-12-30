package com.medical.qr.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BatchDTO {
    private Long medicineId;
    private String batchNo;
    private LocalDate manufactureDate;
    private LocalDate expiryDate;
}
