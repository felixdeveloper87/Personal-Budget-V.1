package com.felixdeveloper.personalbudget.service;

import com.felixdeveloper.personalbudget.dto.LoginRequestDTO;
import com.felixdeveloper.personalbudget.dto.LoginResponseDTO;
import com.felixdeveloper.personalbudget.dto.RegisterRequestDTO;
import com.felixdeveloper.personalbudget.dto.RegisterResponseDTO;
import com.felixdeveloper.personalbudget.exceptions.EmailAlreadyExistsException;
import com.felixdeveloper.personalbudget.exceptions.UsernameAlreadyExistsException;
import com.felixdeveloper.personalbudget.mapper.UserMapper;
import com.felixdeveloper.personalbudget.model.User;
import com.felixdeveloper.personalbudget.repository.BankAccountRepository;
import com.felixdeveloper.personalbudget.repository.UserRepository;
import com.felixdeveloper.personalbudget.security.JwtUtil;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

@Service
public class UserService implements UserDetailsService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final BankAccountRepository accountRepository;

    public UserService(UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtUtil jwtUtil,
            BankAccountRepository accountRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.accountRepository = accountRepository;
    }

    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public RegisterResponseDTO registerNewUser(RegisterRequestDTO dto) {
        if (userRepository.findByUsername(dto.getUsername()).isPresent()) {
            throw new UsernameAlreadyExistsException("Username already exists");
        }

        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new EmailAlreadyExistsException("Email already exists");
        }

        User user = new User();
        user.setUsername(dto.getUsername());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setEmail(dto.getEmail());

        User savedUser = userRepository.save(user);

        return UserMapper.toRegisterResponse(savedUser);
    }


    public LoginResponseDTO login(LoginRequestDTO dto) {
        try {
            UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken(dto.getUsername(),
                    dto.getPassword());
            authenticationManager.authenticate(auth);

            String token = jwtUtil.generateToken(dto.getUsername());

            User user = userRepository.findByUsername(dto.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            return UserMapper.toLoginResponse(user, token);

        } catch (AuthenticationException e) {
            throw new RuntimeException("Invalid username or password");
        }
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
    }
}
