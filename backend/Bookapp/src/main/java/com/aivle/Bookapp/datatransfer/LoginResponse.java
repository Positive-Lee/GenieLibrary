package com.aivle.Bookapp.datatransfer;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class LoginResponse {

    private String accessToken;
    private Long id;
    private String name;
    private String nickname;
    private String email;

    // 프로필 이미지 경로 추가
    private String profileImageUrl;
}
