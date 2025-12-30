package com.medical.qr.service;

import com.medical.qr.dto.MedicineDTO;
import com.medical.qr.entity.Company;
import com.medical.qr.entity.Medicine;
import com.medical.qr.repository.CompanyRepository;
import com.medical.qr.repository.MedicineRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MedicineService {

    private final MedicineRepository medicineRepository;
    private final CompanyRepository companyRepository;

    public MedicineService(MedicineRepository medicineRepository, CompanyRepository companyRepository) {
        this.medicineRepository = medicineRepository;
        this.companyRepository = companyRepository;
    }

    public Medicine addMedicine(MedicineDTO medicineDTO) {
        Long companyId = getCompanyId();
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        Medicine medicine = new Medicine();
        medicine.setCompany(company);
        medicine.setName(medicineDTO.getName());
        medicine.setComposition(medicineDTO.getComposition());
        medicine.setDosage(medicineDTO.getDosage());
        medicine.setInstructions(medicineDTO.getInstructions());

        return medicineRepository.save(medicine);
    }

    public List<MedicineDTO> getMedicines() {
        Long companyId = getCompanyId();
        return medicineRepository.findByCompanyId(companyId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    private MedicineDTO toDTO(Medicine medicine) {
        return new MedicineDTO(
                medicine.getId(),
                medicine.getName(),
                medicine.getComposition(),
                medicine.getDosage(),
                medicine.getInstructions()
        );
    }

    private Long getCompanyId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return (Long) auth.getDetails();
    }
}
