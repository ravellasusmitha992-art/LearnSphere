package com.learnsphere.controller;
import com.learnsphere.model.*;import com.learnsphere.repo.*;import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;import jakarta.validation.constraints.*;import org.springframework.http.*;import org.springframework.web.bind.annotation.*;import java.util.*;
@org.springframework.transaction.annotation.Transactional
@RestController @RequestMapping("/api/courses") public class CourseController {
 private final BookmarkRepository bookmarks;private final LessonRepository lessons;private final CourseRepository courses;private final EnrollmentRepository enrollments;private final CurrentUser current;
 public CourseController(CourseRepository c,EnrollmentRepository e,CurrentUser u,LessonRepository l,BookmarkRepository bookmarks){this.bookmarks=bookmarks;lessons=l;courses=c;enrollments=e;current=u;}
 public record CourseRequest(@NotBlank @Size(max=200) String title,@NotBlank @Size(max=100) String category,@Size(max=4000) String description,@Size(max=50) String level,@Size(max=255) String thumbnailUrl,@Min(1) @Max(10000) Integer durationHours,Boolean published){}
 @GetMapping public List<Map<String,Object>> all(){User u=current.get();return courses.findAll().stream().filter(c->c.isPublished()||c.getInstructor().getId().equals(u.getId())||u.getRole()==Role.ADMIN).sorted(Comparator.comparing(Course::getCreatedAt).reversed()).map(this::view).toList();}
 @GetMapping("/{id}") public Map<String,Object> one(@PathVariable Long id){Course c=find(id);if(!c.isPublished())authorize(c);return view(c);}
 @GetMapping("/managed") public List<Map<String,Object>> managed(){User u=current.get();if(u.getRole()==Role.STUDENT)throw new org.springframework.security.access.AccessDeniedException("Management access required");return (u.getRole()==Role.ADMIN?courses.findAll():courses.findByInstructorIdOrderByCreatedAtDesc(u.getId())).stream().map(this::view).toList();}
 @PostMapping public ResponseEntity<?> create(@Valid @RequestBody CourseRequest r){Course c=new Course();copy(r,c);c.setInstructor(current.get());return ResponseEntity.status(201).body(view(courses.save(c)));}
 @PutMapping("/{id}") public Map<String,Object> update(@PathVariable Long id,@Valid @RequestBody CourseRequest r){Course c=find(id);authorize(c);copy(r,c);return view(courses.save(c));}
 @DeleteMapping("/{id}") @org.springframework.transaction.annotation.Transactional public ResponseEntity<?> delete(@PathVariable Long id){Course c=find(id);authorize(c);if(enrollments.countByCourseId(id)>0)throw new IllegalArgumentException("Courses with learners cannot be deleted; unpublish instead");if(lessons.countByCourseId(id)>0)throw new IllegalArgumentException("Remove course lessons before deleting the course");bookmarks.deleteByCourseId(id);courses.delete(c);return ResponseEntity.noContent().build();}
 @PostMapping("/{id}/enroll") public ResponseEntity<?> enroll(@PathVariable Long id){User u=current.get();if(u.getRole()!=Role.STUDENT)return ResponseEntity.status(403).body(Map.of("message","Only students can enroll"));Course c=find(id);if(!c.isPublished())throw new NoSuchElementException("Course not available");if(enrollments.existsByCourseIdAndStudentId(id,u.getId()))return ResponseEntity.badRequest().body(Map.of("message","Already enrolled"));Enrollment e=new Enrollment();e.setCourse(c);e.setStudent(u);enrollments.save(e);return ResponseEntity.status(201).body(Map.of("message","Enrollment successful"));}
 @GetMapping("/{id}/students") public List<Map<String,Object>> students(@PathVariable Long id){Course c=find(id);authorize(c);return enrollments.findByCourseIdOrderByEnrolledAtDesc(id).stream().map(e->Map.<String,Object>of("id",e.getStudent().getId(),"fullName",e.getStudent().getFullName(),"email",e.getStudent().getEmail(),"status",e.getStatus().name())).toList();}
 private Course find(Long id){return courses.findById(id).orElseThrow(()->new NoSuchElementException("Course not found"));}
 private void authorize(Course c){User u=current.get();if(u.getRole()!=Role.ADMIN&&(u.getRole()!=Role.INSTRUCTOR||!c.getInstructor().getId().equals(u.getId())))throw new org.springframework.security.access.AccessDeniedException("You cannot manage this course");}
 private void copy(CourseRequest r,Course c){c.setTitle(r.title().trim());c.setCategory(r.category().trim());c.setDescription(r.description());c.setLevel(r.level());c.setThumbnailUrl(r.thumbnailUrl());c.setDurationHours(r.durationHours());if(r.published()!=null)c.setPublished(r.published());}
 private Map<String,Object> view(Course c){
  Map<String,Object> result=new LinkedHashMap<>();
  result.put("id",c.getId());result.put("title",c.getTitle());result.put("category",c.getCategory());
  result.put("description",Objects.toString(c.getDescription(),""));result.put("level",Objects.toString(c.getLevel(),"Beginner"));
  result.put("thumbnailUrl",Objects.toString(c.getThumbnailUrl(),""));result.put("durationHours",c.getDurationHours());
  result.put("published",c.isPublished());result.put("instructor",c.getInstructor().getFullName());
  result.put("instructorId",c.getInstructor().getId());result.put("enrolledCount",enrollments.countByCourseId(c.getId()));
  return result;
 }
}
