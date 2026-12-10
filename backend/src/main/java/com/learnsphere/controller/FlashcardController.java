package com.learnsphere.controller;
import com.learnsphere.model.*;
import com.learnsphere.repo.FlashcardRepository;
import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.http.HttpStatus;
import java.util.*;
@RestController @RequestMapping("/api/flashcards")
public class FlashcardController {
 private final FlashcardRepository cards;private final CurrentUser current;
 public FlashcardController(FlashcardRepository cards,CurrentUser current){this.cards=cards;this.current=current;}
 public record Content(@NotBlank @Size(max=120) String topic,@NotBlank @Size(max=1000) String question,@NotBlank @Size(max=3000) String answer){}
 public record Mastery(@NotNull Boolean mastered){}
 private Long student(){var u=current.get();if(u.getRole()!=Role.STUDENT)throw new AccessDeniedException("Student access required");return u.getId();}
 private Flashcard owned(Long id){return cards.findByIdAndStudentId(id,student()).orElseThrow(()->new NoSuchElementException("Flashcard not found"));}
 @GetMapping public List<Flashcard> list(){return cards.findByStudentIdOrderByIdDesc(student());}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Flashcard add(@Valid @RequestBody Content c){return cards.save(new Flashcard(student(),c.topic().trim(),c.question().trim(),c.answer().trim()));}
 @PutMapping("/{id}") @Transactional public Flashcard edit(@PathVariable Long id,@Valid @RequestBody Content c){Flashcard f=owned(id);f.revise(c.topic().trim(),c.question().trim(),c.answer().trim());return cards.save(f);}
 @PatchMapping("/{id}") @Transactional public Flashcard mastery(@PathVariable Long id,@Valid @RequestBody Mastery m){Flashcard f=owned(id);f.setMastered(m.mastered());return cards.save(f);}
 @DeleteMapping("/{id}") @Transactional @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){cards.delete(owned(id));}
}
