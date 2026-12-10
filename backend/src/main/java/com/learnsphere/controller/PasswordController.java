package com.learnsphere.controller;
import com.learnsphere.model.User;
import com.learnsphere.repo.UserRepository;
import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.nio.charset.StandardCharsets;
import java.util.Map;
@RestController @RequestMapping("/api/account/password")
public class PasswordController {
 private final CurrentUser current;
 private final UserRepository users;
 private final PasswordEncoder encoder;
 public PasswordController(CurrentUser c,UserRepository u,PasswordEncoder e){current=c;users=u;encoder=e;}
 public record Change(@NotBlank @Size(max=72) String currentPassword,@NotBlank @Size(min=8,max=72) String newPassword){}
 @PutMapping @Transactional public Map<String,String> change(@Valid @RequestBody Change r){
  User u=current.get();
  if(r.currentPassword().getBytes(StandardCharsets.UTF_8).length>72||!encoder.matches(r.currentPassword(),u.getPassword()))throw new IllegalArgumentException("Current password is incorrect");
  if(r.newPassword().getBytes(StandardCharsets.UTF_8).length>72)throw new IllegalArgumentException("Password exceeds 72 UTF-8 bytes");
  if(encoder.matches(r.newPassword(),u.getPassword()))throw new IllegalArgumentException("Choose a different password");
  u.setPassword(encoder.encode(r.newPassword()));users.save(u);
  return Map.of("message","Password updated");
 }
}
