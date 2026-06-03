package com.flowhrs.employee.config;

import com.flowhrs.employee.domain.User;
import com.flowhrs.employee.domain.UserRole;
import com.flowhrs.employee.repository.UserRepository;
import com.flowhrs.employee.service.AuthService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements ApplicationRunner {

    private final UserRepository userRepository;
    private final AuthService authService;
    private final String adminEmail;
    private final String adminPassword;

    public DataInitializer(
            UserRepository userRepository,
            AuthService authService,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.password}") String adminPassword) {
        this.userRepository = userRepository;
        this.authService = authService;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (userRepository.existsByEmail(adminEmail)) {
            return;
        }
        User admin = new User();
        admin.setEmail(adminEmail);
        admin.setPasswordHash(authService.getPasswordEncoder().encode(adminPassword));
        admin.setRole(UserRole.HR_ADMIN);
        userRepository.save(admin);
    }
}
