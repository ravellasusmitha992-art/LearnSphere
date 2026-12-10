package com.learnsphere.dto;
import jakarta.validation.constraints.*;
public record ProfileRequest(@NotBlank @Size(max=120) String fullName,@Size(max=180) String headline,@Size(max=255) String avatarUrl) {}
