package com.learnsphere.controller;
import com.learnsphere.model.StudyGoal;
import com.learnsphere.repo.StudyGoalRepository;
import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.*;
@RestController @RequestMapping("/api/goals")
public class StudyGoalController {
 private final StudyGoalRepository goals;
 private final CurrentUser current;
 public StudyGoalController(StudyGoalRepository g,CurrentUser c){goals=g;current=c;}
 public record GoalRequest(@NotBlank @Size(max=200) String title,@NotNull LocalDate dueDate){}
 public record Completion(@NotNull Boolean completed){}
 private StudyGoal owned(Long id){return goals.findByIdAndStudentId(id,current.get().getId()).orElseThrow(()->new NoSuchElementException("Goal not found"));}
 @GetMapping public List<StudyGoal> list(){return goals.findByStudentIdOrderByDueDateAscIdAsc(current.get().getId());}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public StudyGoal create(@Valid @RequestBody GoalRequest r){return goals.save(new StudyGoal(current.get().getId(),r.title().trim(),r.dueDate()));}
 @PutMapping("/{id}") @Transactional public StudyGoal edit(@PathVariable Long id,@Valid @RequestBody GoalRequest r){StudyGoal g=owned(id);g.revise(r.title().trim(),r.dueDate());return goals.save(g);}
 @PatchMapping("/{id}") @Transactional public StudyGoal toggle(@PathVariable Long id,@Valid @RequestBody Completion r){StudyGoal g=owned(id);g.setCompleted(r.completed());return goals.save(g);}
 @DeleteMapping("/{id}") @Transactional @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){goals.delete(owned(id));}
}
