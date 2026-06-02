package kg.inai.financialliteracy.controller;

import kg.inai.financialliteracy.dto.GameSessionDto;
import kg.inai.financialliteracy.service.GameSessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/game")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class GameSessionController {

    private final GameSessionService gameSessionService;

    @PostMapping("/start")
    public ResponseEntity<GameSessionDto> startNewSession(@RequestParam Long userId) {
        return ResponseEntity.ok(gameSessionService.createNewSession(userId));
    }

    @PostMapping("/next-turn")
    public ResponseEntity<GameSessionDto> processNextTurn(@RequestParam Long sessionId) {
        return ResponseEntity.ok(gameSessionService.calculateNextMonth(sessionId));
    }

    @GetMapping("/status/{sessionId}")
    public ResponseEntity<GameSessionDto> getSessionStatus(@PathVariable Long sessionId) {
        return ResponseEntity.ok(gameSessionService.getSessionById(sessionId));
    }
}