package com.aivle.Bookapp.service;

import com.aivle.Bookapp.datatransfer.LoginRequest;
import com.aivle.Bookapp.datatransfer.LoginResponse;
import com.aivle.Bookapp.datatransfer.SignupRequest;
import com.aivle.Bookapp.datatransfer.UpdateRequest;
import com.aivle.Bookapp.domain.User;
import com.aivle.Bookapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordService passwordService;
    private final TokenService tokenService;

    // 회원 가입
    public void signup(SignupRequest signUp){
        if(userRepository.existsByEmail(signUp.getEmail())){
            throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 존재하는 이메일입니다.");
        }

        if(userRepository.existsByNickname(signUp.getNickname())){
            throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 존재하는 닉네임입니다.");
        }

        User user = new User();

        user.setEmail(signUp.getEmail());
        user.setName(signUp.getName());
        user.setNickname(signUp.getNickname());
        user.setPw(passwordService.encode(signUp.getPw()));

        try {
            userRepository.saveAndFlush(user);
        } catch (DataIntegrityViolationException e){
            throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 등록된 회원 정보입니다.");
        }
    }

    // 로그인
    public LoginResponse login(LoginRequest login) {
        System.out.println("회원 존재 여부: " +
                userRepository.existsByEmail(login.getEmail()));

        User user = userRepository.findByEmail(login.getEmail())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "이메일이 존재하지 않습니다."
                ));

        System.out.println("비밀번호 일치 여부: " +
                passwordService.matches(login.getPw(), user.getPw()));

        if(!passwordService.matches(login.getPw(), user.getPw())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "비밀번호가 일치하지 않습니다.");
        }

        String token = tokenService.createToken(user.getId());

        return new LoginResponse(
                token,
                user.getId(),
                user.getName(),
                user.getNickname(),
                user.getEmail()
        );
    }

    // 현재 로그인 사용자 조회
    public LoginResponse me(String authorization){
        Long id = tokenService.validateToken(authorization);

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));

        return new LoginResponse(
                authorization.substring(7),
                user.getId(),
                user.getName(),
                user.getNickname(),
                user.getEmail()
        );
    }

    // 로그아웃
    public void logout(String authorization) {
        tokenService.removeToken(authorization);
    }

    // 회원 정보 수정
    public void update(String authorization, UpdateRequest update){
        Long id = tokenService.validateToken(authorization);

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        if(update.getName() != null){
            user.setName(update.getName());
        }

        if(update.getNickname() != null){
            if(!update.getNickname().equals(user.getNickname()) && userRepository.existsByNickname(update.getNickname())){
                throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 존재하는 닉네임입니다.");
            }
            user.setNickname(update.getNickname());
        }

        if (update.getPw() != null) {
            if (update.getPw().isBlank()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "비밀번호는 필수입니다.");
            }

            if (update.getCurrentPw() == null ||
                    !passwordService.matches(update.getCurrentPw(), user.getPw())) {

                throw new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "현재 비밀번호가 일치하지 않습니다.");
            }

            user.setPw((passwordService.encode(update.getPw())));
        }


        userRepository.save(user);
    }

    // 회원 탈퇴
    @Transactional
    public void delete(String authorization, String pw){
        Long id = tokenService.validateToken(authorization);

        User user = userRepository.findById(id)
                        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "회원이 존재하지 않습니다."));

        if(pw == null || !passwordService.matches(pw, user.getPw())){
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "비밀번호가 일치하지 않습니다.");
        }
        user.setEmail("deleted_" + id + "@withdrawn.com");
        user.setName("알 수 없음");
        user.setNickname("알 수 없음#" + id);
        user.setPw(passwordService.encode(java.util.UUID.randomUUID().toString()));
        userRepository.save(user);
        tokenService.removeToken(authorization);
        
    }
}
