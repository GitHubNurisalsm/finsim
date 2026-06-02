package com.example.finsimbackend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/")
@CrossOrigin(origins = "http://localhost:3000")
public class StatusController {

    @GetMapping
    public ResponseEntity<Map<String, Object>> root() {
        return ResponseEntity.ok(
            Map.of(
                "status", "ok",
                "service", "finsim-backend",
                "endpoints", List.of("/api/game/state", "/api/game/save"),
                "description", "Spring Boot backend for the FinSim financial simulator"
            )
        );
    }
}
