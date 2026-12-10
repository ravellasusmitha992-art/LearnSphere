package com.learnsphere.controller;
import com.learnsphere.model.Bookmark;
import com.learnsphere.repo.*;
import com.learnsphere.service.CurrentUser;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
@RestController @RequestMapping("/api/bookmarks")
public class BookmarkController {
 private final BookmarkRepository bookmarks;
 private final CourseRepository courses;
 private final CurrentUser current;
 public BookmarkController(BookmarkRepository b,CourseRepository c,CurrentUser u){bookmarks=b;courses=c;current=u;}
 @GetMapping public List<Long> list(){return bookmarks.findByStudentIdOrderByCreatedAtDesc(current.get().getId()).stream().map(Bookmark::getCourseId).filter(id->courses.findById(id).map(c->c.isPublished()).orElse(false)).toList();}
 @PutMapping("/{id}") @Transactional public Map<String,Boolean> save(@PathVariable Long id){
  Long user=current.get().getId();
  if(!courses.findById(id).map(c->c.isPublished()).orElse(false))throw new NoSuchElementException("Course not available");
  if(!bookmarks.existsByStudentIdAndCourseId(user,id))bookmarks.save(new Bookmark(user,id));
  return Map.of("saved",true);
 }
 @DeleteMapping("/{id}") @Transactional public Map<String,Boolean> remove(@PathVariable Long id){bookmarks.deleteByStudentIdAndCourseId(current.get().getId(),id);return Map.of("saved",false);}
}
