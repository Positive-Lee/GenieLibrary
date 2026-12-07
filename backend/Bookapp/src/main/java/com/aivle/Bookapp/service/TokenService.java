package com.aivle.Bookapp.service;

import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class TokenService {
    @Getter
    @AllArgsConstructor
    private static class TokenInfo{
        private final Long userId;
        private final Instant expireAt;
    }

    private final Map<String, TokenInfo> tokens = new ConcurrentHashMap<>();

    private final SecureRandom random = new SecureRandom();

    public String createToken(Long userId) {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);

        String token = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(bytes);

        tokens.put(token, new TokenInfo(
                userId,
                Instant.now().plusSeconds(3600)
        ));

        return token;
    }

    public Long validateToken(String authorization) {
        String token = extractToken(authorization);
        TokenInfo info = tokens.get(token);

        if(info == null || !Instant.now().isBefore(info.getExpireAt())){
            tokens.remove(token);

            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "유효하지 않은 토큰입니다.");
        }

        return info.getUserId();
    }

    public void removeToken(String authorization) {
        tokens.remove(extractToken(authorization));
    }

    private String extractToken(String authorization) {
        if(authorization == null || !authorization.startsWith("Bearer")){
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "인증 정보가 없습니다.");
        }

        return authorization.substring(7);
    }
}
