package com.learnsphere.controller;
import com.learnsphere.model.*;import com.learnsphere.repo.UserRepository;import com.learnsphere.security.JwtService;
import jakarta.validation.Valid;import jakarta.validation.constraints.*;import org.springframework.http.*;import org.springframework.security.crypto.password.PasswordEncoder;import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestController @RequestMapping("/api/auth") public class AuthController {
 private final UserRepository users;private final PasswordEncoder encoder;private final JwtService jwt;
 public AuthController(UserRepository u,PasswordEncoder e,JwtService j){users=u;encoder=e;jwt=j;}
 public record Register(@NotBlank @Size(max=120) String fullName,@Email @NotBlank @Size(max=254) String email,@NotBlank @Size(min=8,max=72) String password){}
 public record Login(@Email @NotBlank @Size(max=254) String email,@NotBlank @Size(max=72) String password){}
 @PostMapping("/register") public ResponseEntity<?> register(@Valid @RequestBody Register r){String email=r.email().trim().toLowerCase(java.util.Locale.ROOT);if(users.existsByEmail(email))return ResponseEntity.badRequest().body(Map.of("message","Email already registered"));if(r.password().getBytes(java.nio.charset.StandardCharsets.UTF_8).length>72)throw new IllegalArgumentException("Password exceeds 72 UTF-8 bytes");User u=new User();u.setFullName(r.fullName().trim());u.setEmail(email);u.setPassword(encoder.encode(r.password()));u.setRole(Role.STUDENT);users.save(u);return ResponseEntity.status(201).body(view(u));}
 @PostMapping("/login") public ResponseEntity<?> login(@Valid @RequestBody Login r){User u=users.findByEmail(r.email().trim().toLowerCase(java.util.Locale.ROOT)).orElse(null);if(u==null||!encoder.matches(r.password(),u.getPassword()))return ResponseEntity.status(401).body(Map.of("message","Invalid email or password"));return ResponseEntity.ok(view(u));}
 private Map<String,Object> view(User u){return Map.of("token",jwt.generate(u.getEmail(),u.getRole().name()),"fullName",u.getFullName(),"email",u.getEmail(),"role",u.getRole().name());}
}
