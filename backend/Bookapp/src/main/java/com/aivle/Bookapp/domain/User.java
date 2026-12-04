package com.aivle.Bookapp.domain;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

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
    @Column(nullable = false, length = 50)
    @NotBlank(message = "비밀번호는 필수입니다.")
    private String pw;
    @Column(nullable = false, length = 50)
    @NotBlank(message = "이름은 필수입니다.")
    private String name;
    @Column(nullable = false, length = 50)
    @NotBlank(message = "닉네임은 필수입니다.")
    private String nickname;
    @Column(nullable = false)
    private String createdAt;
    @Column(nullable = false)
    private String updatedAt;
}
