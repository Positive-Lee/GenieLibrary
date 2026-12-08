package com.aivle.Bookapp.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    @NotBlank(message = "이메일은 필수입니다.")
    @Email(message = "이메일 형식이 아닙니다.")
    private String email;

    @Column(nullable = false, length = 255)
    @NotBlank(message = "비밀번호는 필수입니다.")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String pw;

    @Column(nullable = false, length = 50)
    @NotBlank(message = "이름은 필수입니다.")
    private String name;

    @Column(nullable = false, length = 50, unique = true)
    @NotBlank(message = "닉네임은 필수입니다.")
    private String nickname;

    // 프로필 이미지 경로
    @Column(length = 500)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private String profileImageUrl;

    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private LocalDateTime createdAt;

    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private LocalDateTime updatedAt;

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = createdAt;
    }

    @PreUpdate
    public void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}