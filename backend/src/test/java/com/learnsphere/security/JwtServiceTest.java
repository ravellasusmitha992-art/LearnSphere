package com.learnsphere.security;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;
import java.util.Base64;
import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {

    private JwtService service;

    @BeforeEach
    void setup() {
        service = new JwtService();
        byte[] key = new byte[32];
        new java.security.SecureRandom().nextBytes(key);
        ReflectionTestUtils.setField(service, "secret",
            Base64.getEncoder().encodeToString(key));
        ReflectionTestUtils.setField(service, "expiration", 60000L);
    }

    @Test
    void generatedTokenContainsCorrectEmail() {
        String token = service.generate("student@example.com", "STUDENT");
        assertEquals("student@example.com", service.email(token));
    }

    @Test
    void generatedTokenIsValid() {
        assertTrue(service.valid(
            service.generate("student@example.com", "STUDENT")));
    }

    @Test
    void rejectsMalformedToken() {
        assertFalse(service.valid("invalid-token"));
    }

    @Test
    void rejectsEmptyToken() {
        assertFalse(service.valid(""));
    }

    @Test
    void rejectsExpiredToken() {
        ReflectionTestUtils.setField(service, "expiration", -60000L);
        String token = service.generate("student@example.com", "STUDENT");
        assertFalse(service.valid(token));
    }
}
