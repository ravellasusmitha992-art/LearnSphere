package com.learnsphere.controller;
import com.learnsphere.model.*;import com.learnsphere.repo.UserRepository;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestController @RequestMapping("/api/users") public class UserController {
 private final UserRepository users;private final com.learnsphere.service.CurrentUser current;public UserController(UserRepository u,com.learnsphere.service.CurrentUser c){users=u;current=c;}
 @GetMapping public List<Map<String,Object>> all(){return users.findAll().stream().map(this::view).toList();}
 @PatchMapping("/{id}/role") public Map<String,Object> role(@PathVariable Long id,@RequestBody Map<String,String> b){User u=users.findById(id).orElseThrow(()->new NoSuchElementException("User not found"));if(b.get("role")==null)throw new IllegalArgumentException("Role is required");Role role=Role.valueOf(b.get("role"));if(u.getId().equals(current.get().getId())&&role!=Role.ADMIN)throw new IllegalArgumentException("You cannot remove your own admin access");u.setRole(role);return view(users.save(u));}
 private Map<String,Object> view(User u){return Map.of("id",u.getId(),"fullName",u.getFullName(),"email",u.getEmail(),"role",u.getRole().name(),"createdAt",u.getCreatedAt().toString());}
}
