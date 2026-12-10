package com.learnsphere.controller;
import com.learnsphere.model.*;
import com.learnsphere.repo.LearningResourceRepository;
import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.http.HttpStatus;
import java.net.URI;
import java.util.*;
@RestController @RequestMapping("/api/resources") @Transactional
public class LearningResourceController {
 private final LearningResourceRepository resources;private final CurrentUser current;
 public LearningResourceController(LearningResourceRepository resources,CurrentUser current){this.resources=resources;this.current=current;}
 public record Entry(@NotBlank @Size(max=160) String title,@NotBlank @Size(max=1000) String url,@NotBlank @Size(max=100) String category){}
 public record Status(@NotNull Boolean reviewed){}
 private Long student(){User u=current.get();if(u.getRole()!=Role.STUDENT)throw new AccessDeniedException("Student access required");return u.getId();}
 private LearningResource owned(Long id){return resources.findByIdAndStudentId(id,student()).orElseThrow(()->new NoSuchElementException("Resource not found"));}
 private String url(String value){try{URI uri=URI.create(value.trim());if(uri.getHost()!=null&&uri.getUserInfo()==null&&("https".equalsIgnoreCase(uri.getScheme())||"http".equalsIgnoreCase(uri.getScheme())))return uri.toString();}catch(IllegalArgumentException ignored){}throw new IllegalArgumentException("Enter a valid HTTP or HTTPS URL");}
 @GetMapping public List<LearningResource> list(){return resources.findByStudentIdOrderByIdDesc(student());}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public LearningResource add(@Valid @RequestBody Entry e){return resources.save(new LearningResource(student(),e.title().trim(),url(e.url()),e.category().trim()));}
 @PutMapping("/{id}") public LearningResource edit(@PathVariable Long id,@Valid @RequestBody Entry e){LearningResource r=owned(id);r.revise(e.title().trim(),url(e.url()),e.category().trim());return r;}
 @PatchMapping("/{id}") public LearningResource review(@PathVariable Long id,@Valid @RequestBody Status s){LearningResource r=owned(id);r.setReviewed(s.reviewed());return r;}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void remove(@PathVariable Long id){resources.delete(owned(id));}
}
