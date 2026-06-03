package com.example.finsimbackend.controller;

import com.example.finsimbackend.model.AdminDataDto;
import com.example.finsimbackend.model.BankStatusDto;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    private static AdminDataDto adminState = AdminDataDto.example();

    @GetMapping("/state")
    public ResponseEntity<AdminDataDto> getAdminState() {
        return ResponseEntity.ok(adminState);
    }

    @PostMapping("/state")
    public ResponseEntity<AdminDataDto> saveAdminState(@RequestBody AdminDataDto state) {
        adminState = state;
        return ResponseEntity.ok(adminState);
    }

    @GetMapping("/bank/status")
    public ResponseEntity<BankStatusDto> getBankStatus() {
        return ResponseEntity.ok(BankStatusDto.example());
    }
}
