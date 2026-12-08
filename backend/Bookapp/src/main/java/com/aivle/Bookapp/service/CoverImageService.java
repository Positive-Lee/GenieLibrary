package com.aivle.Bookapp.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Base64;
import java.util.UUID;

@Service
public class CoverImageService {

    @Value("${app.cover-upload-dir:./uploads/covers}")
    private String uploadDir;

    // Base64 이미지 → 실제 파일 저장
    public String save(String imageData) {

        if (imageData == null || imageData.isBlank()) {
            return null;
        }

        // 기존에 저장된 이미지 경로라면 그대로 사용
        if (imageData.startsWith("/images/covers/")) {
            return imageData;
        }

        String extension;
        String prefix;

        if (imageData.startsWith("data:image/webp;base64,")) {
            extension = ".webp";
            prefix = "data:image/webp;base64,";
        } else if (imageData.startsWith("data:image/png;base64,")) {
            extension = ".png";
            prefix = "data:image/png;base64,";
        } else if (imageData.startsWith("data:image/jpeg;base64,")) {
            extension = ".jpg";
            prefix = "data:image/jpeg;base64,";
        } else {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "JPG, PNG, WebP 이미지만 저장할 수 있습니다."
            );
        }

        try {
            String base64 = imageData.substring(prefix.length());
            byte[] imageBytes = Base64.getDecoder().decode(base64);

            // 이미지 크기 제한: 5MB
            if (imageBytes.length == 0 ||
                    imageBytes.length > 5 * 1024 * 1024) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "표지 이미지 크기는 5MB 이하여야 합니다."
                );
            }

            Path directory = Paths.get(uploadDir)
                    .toAbsolutePath()
                    .normalize();

            Files.createDirectories(directory);

            String filename = UUID.randomUUID() + extension;
            Path filePath = directory.resolve(filename);

            Files.write(filePath, imageBytes);

            // DB에는 이미지 파일 경로만 저장
            return "/images/covers/" + filename;

        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "올바르지 않은 이미지 데이터입니다."
            );
        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "표지 이미지 저장에 실패했습니다."
            );
        }
    }
}