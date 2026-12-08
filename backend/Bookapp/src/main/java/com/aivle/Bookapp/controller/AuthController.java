package com.aivle.Bookapp.controller;

import com.aivle.Bookapp.datatransfer.LoginRequest;
import com.aivle.Bookapp.datatransfer.LoginResponse;
import com.aivle.Bookapp.datatransfer.SignupRequest;
import com.aivle.Bookapp.datatransfer.UpdateRequest;
import com.aivle.Bookapp.service.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    // 회원 가입
    @PostMapping("/signup")
    @ResponseStatus(HttpStatus.CREATED)
    public void signup(
            @Valid @RequestBody SignupRequest request
    ) {
        authService.signup(request);
    }

    // 로그인
    @PostMapping("/login")
    public LoginResponse login(
            @Valid @RequestBody LoginRequest request
    ) {
        return authService.login(request);
    }

    // 회원 정보 조회
    @GetMapping("/me")
    public LoginResponse me(
            @RequestHeader(
                    value = "Authorization",
                    required = false
            ) String authorization
    ) {
        return authService.me(authorization);
    }

    // 로그아웃
    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(
            @RequestHeader(
                    value = "Authorization",
                    required = false
            ) String authorization
    ) {
        authService.logout(authorization);
    }

    // 회원 정보 수정
    @PatchMapping("/me")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void update(
            @RequestHeader("Authorization") String authorization,
            @Valid @RequestBody UpdateRequest update
    ) {
        authService.update(authorization, update);
    }

    // 프로필 이미지 업로드
    @PostMapping(
            value = "/me/profile-image",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public Map<String, String> uploadProfileImage(
            @RequestHeader("Authorization") String authorization,
            @RequestParam("file") MultipartFile file
    ) {
        String imageUrl =
                authService.uploadProfileImage(
                        authorization,
                        file
                );

        return Map.of("profileImageUrl", imageUrl);
    }

    // 프로필 이미지 삭제
    @DeleteMapping("/me/profile-image")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProfileImage(
            @RequestHeader("Authorization") String authorization
    ) {
        authService.deleteProfileImage(authorization);
    }

    // 회원 탈퇴
    @DeleteMapping("/me")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @RequestHeader("Authorization") String authorization,
            @RequestBody Map<String, String> request
    ) {
        authService.delete(
                authorization,
                request.get("pw")
        );
    }

    // 예외 처리
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> handleException(
            ResponseStatusException e
    ) {
        return ResponseEntity.status(e.getStatusCode())
                .body(Map.of(
                        "message",
                        e.getReason() == null
                                ? "요청 실패"
                                : e.getReason()
                ));
    }
}