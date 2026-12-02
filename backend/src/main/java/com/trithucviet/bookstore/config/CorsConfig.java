package com.trithucviet.bookstore.config;

import java.util.Arrays;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class CorsConfig {

    @Value("${app.cors.allowed-origins:http://localhost:8081,http://localhost:5173}")
    private String allowedOriginsRaw;

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        List<String> originPatterns = new java.util.ArrayList<>(
                Arrays.stream(allowedOriginsRaw.split(","))
                        .map(String::trim)
                        .map(s -> s.replaceAll("/+$", ""))
                        .filter(s -> !s.isEmpty())
                        .toList()
        );
        if (!originPatterns.contains("https://bookstore-mobile-five.vercel.app")) {
            originPatterns.add("https://bookstore-mobile-five.vercel.app");
        }
        if (!originPatterns.contains("https://*.vercel.app")) {
            originPatterns.add("https://*.vercel.app");
        }

        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOriginPatterns(originPatterns);
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setExposedHeaders(List.of("Authorization", "Content-Disposition"));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
