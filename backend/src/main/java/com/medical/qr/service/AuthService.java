package com.medical.qr.service;

import com.medical.qr.dto.LoginRequest;
import com.medical.qr.dto.RegisterRequest;
import com.medical.qr.dto.AuthResponse;
import com.medical.qr.entity.Company;
import com.medical.qr.repository.CompanyRepository;
import com.medical.qr.config.JwtTokenProvider;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class AuthService {

    private final CompanyRepository companyRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthService(CompanyRepository companyRepository, PasswordEncoder passwordEncoder, JwtTokenProvider jwtTokenProvider) {
        this.companyRepository = companyRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    public AuthResponse register(RegisterRequest request) {
        if (companyRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }
        if (companyRepository.findByLicenseNo(request.getLicense_no()).isPresent()) {
            throw new RuntimeException("License number already registered");
        }

        Company company = new Company();
        company.setName(request.getName());
        company.setEmail(request.getEmail());
        company.setLicenseNo(request.getLicense_no());
        company.setPassword(passwordEncoder.encode(request.getPassword()));
        company.setCreatedAt(LocalDateTime.now());

        company = companyRepository.save(company);
        String token = jwtTokenProvider.generateToken(company.getId(), company.getEmail());

        return new AuthResponse(token, "Registration successful");
    }

    public AuthResponse login(LoginRequest request) {
        Company company = companyRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Company not found"));

        if (!passwordEncoder.matches(request.getPassword(), company.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        String token = jwtTokenProvider.generateToken(company.getId(), company.getEmail());
        return new AuthResponse(token, "Login successful");
    }
}
