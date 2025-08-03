package com.felixdeveloper.personalbudget.controller;

import com.felixdeveloper.personalbudget.dto.LoginRequestDTO;
import com.felixdeveloper.personalbudget.dto.LoginResponseDTO;
import com.felixdeveloper.personalbudget.dto.RegisterRequestDTO;
import com.felixdeveloper.personalbudget.dto.RegisterResponseDTO;
import com.felixdeveloper.personalbudget.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.web.bind.annotation.*;
import com.felixdeveloper.personalbudget.security.JwtUtil;
import jakarta.validation.Valid;


@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public UserController(UserService userService,
                          AuthenticationManager authenticationManager,
                          JwtUtil jwtUtil) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<RegisterResponseDTO> register(@Valid @RequestBody RegisterRequestDTO dto) {
        RegisterResponseDTO response = userService.registerNewUser(dto);
        return ResponseEntity.ok(response);
    }


    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@Valid @RequestBody LoginRequestDTO loginRequest) {
        LoginResponseDTO response = userService.login(loginRequest);
        return ResponseEntity.ok(response);
    }


}
