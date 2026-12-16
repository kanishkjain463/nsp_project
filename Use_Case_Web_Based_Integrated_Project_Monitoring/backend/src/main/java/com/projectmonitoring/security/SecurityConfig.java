package com.projectmonitoring.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {
    /*
     * DEVELOPMENT SCAFFOLD ONLY:
     * HTTP Basic is enabled to demonstrate role-based endpoint authorization.
     * Replace with a JWT authentication filter, password hashing, persistent users,
     * token expiry/refresh policy, and tests before deployment.
     */
    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http.csrf(AbstractHttpConfigurer::disable)
            .cors(Customizer.withDefaults())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/health").permitAll()
                .requestMatchers("GET", "/api/projects/**").hasAnyRole("ADMIN", "PROJECT_MANAGER", "VIEWER")
                .requestMatchers("/api/projects/**").hasAnyRole("ADMIN", "PROJECT_MANAGER")
                .anyRequest().authenticated())
            .httpBasic(Customizer.withDefaults());
        return http.build();
    }
}
