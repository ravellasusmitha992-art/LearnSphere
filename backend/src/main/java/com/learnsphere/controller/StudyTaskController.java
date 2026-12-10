package com.learnsphere.controller;
import com.learnsphere.model.*;
import com.learnsphere.repo.StudyTaskRepository;
import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.http.HttpStatus;
import java.time.LocalDate;
import java.util.*;
@RestController @RequestMapping("/api/study-tasks") @Transactional
public class StudyTaskController {
 private final StudyTaskRepository tasks;private final CurrentUser current;
 public StudyTaskController(StudyTaskRepository tasks,CurrentUser current){this.tasks=tasks;this.current=current;}
 public record Entry(@NotBlank @Size(max=180) String title,@NotNull LocalDate plannedDate,@NotNull @Min(1) @Max(720) Integer minutes){}
 public record Status(@NotNull Boolean completed){}
 private Long student(){User u=current.get();if(u.getRole()!=Role.STUDENT)throw new AccessDeniedException("Student access required");return u.getId();}
 private StudyTask owned(Long id){return tasks.findByIdAndStudentId(id,student()).orElseThrow(()->new NoSuchElementException("Task not found"));}
 @GetMapping public List<StudyTask> list(){return tasks.findByStudentIdOrderByPlannedDateAscIdAsc(student());}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public StudyTask add(@Valid @RequestBody Entry e){return tasks.save(new StudyTask(student(),e.title().trim(),e.plannedDate(),e.minutes()));}
 @PutMapping("/{id}") public StudyTask edit(@PathVariable Long id,@Valid @RequestBody Entry e){StudyTask t=owned(id);t.revise(e.title().trim(),e.plannedDate(),e.minutes());return t;}
 @PatchMapping("/{id}") public StudyTask complete(@PathVariable Long id,@Valid @RequestBody Status s){StudyTask t=owned(id);t.setCompleted(s.completed());return t;}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void remove(@PathVariable Long id){tasks.delete(owned(id));}
}
