package com.flowhrs.employee.service;

import com.flowhrs.employee.domain.User;
import com.flowhrs.employee.dto.LoginRequest;
import com.flowhrs.employee.dto.LoginResponse;
import com.flowhrs.employee.exception.InvalidCredentialsException;
import com.flowhrs.employee.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final byte[] secretBytes;
    private final long expirationHours;

    public AuthService(
            UserRepository userRepository,
            @Value("${jwt.secret}") String secret,
            @Value("${jwt.expiration-hours:24}") long expirationHours) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
        this.secretBytes = secret.getBytes(StandardCharsets.UTF_8);
        this.expirationHours = expirationHours;
    }

    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(InvalidCredentialsException::new);

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new InvalidCredentialsException();
        }

        return new LoginResponse(buildJwt(user));
    }

    public BCryptPasswordEncoder getPasswordEncoder() {
        return passwordEncoder;
    }

    private String buildJwt(User user) {
        Instant now = Instant.now();
        long iat = now.getEpochSecond();
        long exp = now.plusSeconds(expirationHours * 3600).getEpochSecond();

        String header  = b64url("{\"alg\":\"HS256\",\"typ\":\"JWT\"}");
        String payload = b64url(String.format(
                "{\"sub\":\"%s\",\"role\":\"%s\",\"email\":\"%s\",\"iat\":%d,\"exp\":%d}",
                user.getId(), user.getRole().name(), user.getEmail(), iat, exp));

        String data = header + "." + payload;
        String signature = b64url(hmacSha256(data));
        return data + "." + signature;
    }

    private static String b64url(String input) {
        return Base64.getUrlEncoder().withoutPadding()
                .encodeToString(input.getBytes(StandardCharsets.UTF_8));
    }

    private static String b64url(byte[] input) {
        return Base64.getUrlEncoder().withoutPadding().encodeToString(input);
    }

    private byte[] hmacSha256(String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secretBytes, "HmacSHA256"));
            return mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
        } catch (Exception e) {
            throw new IllegalStateException("JWT signing failed", e);
        }
    }
}
