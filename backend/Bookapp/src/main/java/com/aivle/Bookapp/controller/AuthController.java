package com.aivle.Bookapp.controller;

import com.aivle.Bookapp.datatransfer.LoginRequest;
import com.aivle.Bookapp.datatransfer.LoginResponse;
import com.aivle.Bookapp.datatransfer.SignupRequest;
import com.aivle.Bookapp.datatransfer.UpdateRequest;
import com.aivle.Bookapp.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
public class AuthController {
    private final AuthService authService;

    @PostMapping("/signup")
    @ResponseStatus(HttpStatus.CREATED)
    public void signup(@Valid @RequestBody SignupRequest request){
        authService.signup(request);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request){
        return authService.login(request);
    }

    @GetMapping("/me")
    public LoginResponse me(@RequestHeader(value = "Authorization", required = false) String authorization){
        return authService.me(authorization);
    }

    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(@RequestHeader(value = "Authorization", required = false) String authorization){
         authService.logout(authorization);
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> handleException(ResponseStatusException e){
        return ResponseEntity.status(e.getStatusCode())
                .body(Map.of("message", e.getReason() == null ? "요청 실패" : e.getReason()));
    }

    @PatchMapping("/me")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void update(@RequestHeader("Authorization") String authorization, @Valid @RequestBody UpdateRequest update){
        authService.update(authorization, update);
    }

    @DeleteMapping("/me")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@RequestHeader("Authorization") String authorization, @RequestBody Map<String, String> request){
        authService.delete(authorization, request.get("pw") );
    }

}
