package com.aivle.Bookapp.datatransfer;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UpdateRequest {
    private String name;
    private String nickname;
    private String pw;
    private String currentPw;
}
