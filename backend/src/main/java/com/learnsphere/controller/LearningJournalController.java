package com.learnsphere.controller;
import com.learnsphere.model.LearningJournal;
import com.learnsphere.model.Role;
import com.learnsphere.repo.LearningJournalRepository;
import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.NoSuchElementException;
@RestController @RequestMapping("/api/journal") @Transactional
public class LearningJournalController {
 private final LearningJournalRepository entries;
 private final CurrentUser current;
 public LearningJournalController(LearningJournalRepository entries,CurrentUser current){this.entries=entries;this.current=current;}
 public record Entry(@NotBlank @Size(max=160) String title,@NotBlank @Size(max=2000) String reflection,@NotNull LocalDate entryDate){}
 public record Status(@NotNull Boolean completed){}
 private Long student(){var u=current.get();if(u.getRole()!=Role.STUDENT)throw new AccessDeniedException("Student access required");return u.getId();}
 private LearningJournal owned(Long id){return entries.findByIdAndStudentId(id,student()).orElseThrow(()->new NoSuchElementException("Entry not found"));}
 @GetMapping @Transactional(readOnly=true) public List<LearningJournal> list(){return entries.findByStudentIdOrderByEntryDateAscIdAsc(student());}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public LearningJournal add(@Valid @RequestBody Entry e){return entries.save(new LearningJournal(student(),e.title().trim(),e.reflection().trim(),e.entryDate()));}
 @PutMapping("/{id}") public LearningJournal edit(@PathVariable Long id,@Valid @RequestBody Entry e){var item=owned(id);item.revise(e.title().trim(),e.reflection().trim(),e.entryDate());return item;}
 @PatchMapping("/{id}") public LearningJournal status(@PathVariable Long id,@Valid @RequestBody Status s){var item=owned(id);item.setCompleted(s.completed());return item;}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void remove(@PathVariable Long id){entries.delete(owned(id));}
}
