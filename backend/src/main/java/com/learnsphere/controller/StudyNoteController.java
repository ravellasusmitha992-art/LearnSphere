package com.learnsphere.controller;
import com.learnsphere.model.*;
import com.learnsphere.repo.StudyNoteRepository;
import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
@RestController @RequestMapping("/api/notes") public class StudyNoteController {
 private final StudyNoteRepository notes; private final CurrentUser current;
 public StudyNoteController(StudyNoteRepository n,CurrentUser c){notes=n;current=c;}
 public record NoteRequest(@NotBlank @Size(max=200) String title,@NotBlank @Size(max=6000) String body){}
 private User student(){User u=current.get();if(u.getRole()!=Role.STUDENT)throw new AccessDeniedException("Student access required");return u;}
 private StudyNote owned(Long id){return notes.findByIdAndStudentId(id,student().getId()).orElseThrow(()->new NoSuchElementException("Note not found"));}
 private Map<String,Object> view(StudyNote n){return Map.of("id",n.getId(),"title",n.getTitle(),"body",n.getBody(),"updatedAt",n.getUpdatedAt());}
 @GetMapping public List<Map<String,Object>> list(){return notes.findByStudentIdOrderByUpdatedAtDesc(student().getId()).stream().map(this::view).toList();}
 @PostMapping public Map<String,Object> create(@Valid @RequestBody NoteRequest r){StudyNote n=new StudyNote();n.setStudent(student());return save(n,r);}
 @PutMapping("/{id}") @Transactional public Map<String,Object> update(@PathVariable Long id,@Valid @RequestBody NoteRequest r){return save(owned(id),r);}
 @DeleteMapping("/{id}") @Transactional public void delete(@PathVariable Long id){notes.delete(owned(id));}
 private Map<String,Object> save(StudyNote n,NoteRequest r){n.setTitle(r.title().trim());n.setBody(r.body().trim());return view(notes.saveAndFlush(n));}
}
