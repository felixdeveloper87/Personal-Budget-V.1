package com.felixdeveloper.personalbudget.dto;

public class LoginResponseDTO {
    private String token;
    private String username;
    private Long userId;

    public LoginResponseDTO() {}

    public LoginResponseDTO(String token, String username, Long userId) {
        this.token = token;
        this.username = username;
        this.userId = userId;    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public Long getAccountId() {
        return userId;
    }

    public void setAccountId(Long accountId) {
        this.userId = accountId;
    }
}
