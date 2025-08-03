package com.felixdeveloper.personalbudget.mapper;

import com.felixdeveloper.personalbudget.dto.*;
import com.felixdeveloper.personalbudget.model.User;

public class UserMapper {
    public static RegisterResponseDTO toRegisterResponse(User user) {
        return new RegisterResponseDTO(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                "User registered successfully"
        );
    }

    public static LoginResponseDTO toLoginResponse(User user, String token) {
        return new LoginResponseDTO(token, user.getUsername(), user.getId());
    }
}
