package com.learnsphere.controller;
import com.learnsphere.model.StudySession;
import com.learnsphere.repo.StudySessionRepository;
import com.learnsphere.service.CurrentUser;
import com.learnsphere.model.Role;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import java.time.LocalDate;
import java.util.*;
@RestController @RequestMapping("/api/study-sessions")
public class StudySessionController {
 private final StudySessionRepository sessions; private final CurrentUser current;
 public StudySessionController(StudySessionRepository sessions,CurrentUser current){this.sessions=sessions;this.current=current;}
 public record Entry(@NotBlank @Size(max=150) String topic,@NotNull @PastOrPresent LocalDate studyDate,@NotNull @Min(1) @Max(720) Integer minutes){}
 private Long student(){var u=current.get();if(u.getRole()!=Role.STUDENT)throw new AccessDeniedException("Student access required");return u.getId();}
 private StudySession owned(Long id){return sessions.findByIdAndStudentId(id,student()).orElseThrow(()->new NoSuchElementException("Session not found"));}
 @GetMapping public List<StudySession> list(){return sessions.findByStudentIdOrderByStudyDateDescIdDesc(student());}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public StudySession add(@Valid @RequestBody Entry e){return sessions.save(new StudySession(student(),e.topic().trim(),e.studyDate(),e.minutes()));}
 @PutMapping("/{id}") @Transactional public StudySession edit(@PathVariable Long id,@Valid @RequestBody Entry e){StudySession s=owned(id);s.revise(e.topic().trim(),e.studyDate(),e.minutes());return sessions.save(s);}
 @DeleteMapping("/{id}") @Transactional @ResponseStatus(HttpStatus.NO_CONTENT) public void remove(@PathVariable Long id){sessions.delete(owned(id));}
}
