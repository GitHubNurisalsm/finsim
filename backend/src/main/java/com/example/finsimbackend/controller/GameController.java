package com.example.finsimbackend.controller;

import com.example.finsimbackend.model.GameStateDto;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/game")
@CrossOrigin(origins = "http://localhost:3000")
public class GameController {

    private static GameStateDto savedState = GameStateDto.example();

    @GetMapping("/state")
    public ResponseEntity<GameStateDto> getGameState() {
        return ResponseEntity.ok(savedState);
    }

    @PostMapping("/save")
    public ResponseEntity<GameStateDto> saveGameState(@RequestBody GameStateDto state) {
        savedState = state;
        return ResponseEntity.ok(savedState);
    }
}
