package com.aivle.Bookapp.service;

import org.springframework.stereotype.Service;

import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;

@Service
public class PasswordService {
    private final SecureRandom random = new SecureRandom();
    private static final  int ITERATIONS = 600000;

    public String encode(String pw){
        byte[] salt = new byte[16];
        random.nextBytes(salt);

        byte[] hash = hash(pw, salt);

        return Base64.getEncoder().encodeToString(salt) + ":" + Base64.getEncoder().encodeToString(hash);
    }

    public boolean matches(String pw, String encodePw){
        try {
            String[] parts = encodePw.split(":");

            byte[] salt = Base64.getDecoder().decode(parts[0]);
            byte[] savedHash = Base64.getDecoder().decode(parts[1]);

            return MessageDigest.isEqual(savedHash, hash(pw, salt));
        } catch (RuntimeException e){
            return false;
        }
    }

    private byte[] hash(String pw, byte[] salt) {
        PBEKeySpec spec = new PBEKeySpec(pw.toCharArray(), salt, ITERATIONS, 256);

        try {
            SecretKeyFactory factory = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256");

            return factory.generateSecret(spec).getEncoded();
        } catch (Exception e) {
            throw new IllegalStateException("비밀번호 해싱 실패", e);
        } finally {
            spec.clearPassword();
        }
    }

}
