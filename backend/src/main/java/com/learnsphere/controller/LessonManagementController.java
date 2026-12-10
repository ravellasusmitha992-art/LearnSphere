package com.learnsphere.controller;
import com.learnsphere.model.*;
import com.learnsphere.repo.*;
import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.AccessDeniedException;
import java.util.*;
@RestController @RequestMapping("/api/lesson-management")
public class LessonManagementController {
 private final LessonRepository lessons;
 private final LessonProgressRepository progress;
 private final CurrentUser current;
 public LessonManagementController(LessonRepository l,LessonProgressRepository p,CurrentUser u){lessons=l;progress=p;current=u;}
 private Lesson owned(Long id){Lesson l=lessons.findById(id).orElseThrow(()->new NoSuchElementException("Lesson not found"));User u=current.get();if(u.getRole()!=Role.ADMIN&&(u.getRole()!=Role.INSTRUCTOR||!l.getCourse().getInstructor().getId().equals(u.getId())))throw new AccessDeniedException("Not course instructor");return l;}
 @PutMapping("/{id}") @Transactional public Map<String,Object> update(@PathVariable Long id,@Valid @RequestBody LearningController.LessonRequest r){Lesson l=owned(id);if(lessons.existsByCourseIdAndSequenceNumberAndIdNot(l.getCourse().getId(),r.sequenceNumber(),id))throw new IllegalArgumentException("Lesson sequence already exists");l.setTitle(r.title().trim());l.setContent(r.content());l.setVideoUrl(r.videoUrl());l.setSequenceNumber(r.sequenceNumber());return Map.of("id",lessons.save(l).getId());}
 @DeleteMapping("/{id}") @Transactional public Map<String,String> delete(@PathVariable Long id){Lesson l=owned(id);if(progress.existsByLessonId(id))throw new IllegalArgumentException("Completed lessons cannot be deleted");lessons.delete(l);return Map.of("message","Lesson deleted");}
}
