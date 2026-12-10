package com.learnsphere.controller;
import com.learnsphere.dto.ProfileRequest;
import com.learnsphere.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @RequestMapping("/api/profile") public class ProfileController {
 private final ProfileService service;
 public ProfileController(ProfileService s){service=s;}
 @GetMapping public Map<String,Object> read(){return service.read();}
 @PutMapping public Map<String,Object> update(@Valid @RequestBody ProfileRequest r){return service.update(r);}
}
