package com.learnsphere.controller;
import com.learnsphere.model.*;
import com.learnsphere.repo.*;
import com.learnsphere.service.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.http.HttpStatus;
import java.util.*;
@Transactional
@RestController @RequestMapping("/api/reviews")
public class CourseReviewController {
 private final CourseReviewRepository reviews;private final CourseRepository courses;private final EnrollmentRepository enrollments;private final CurrentUser current;
 public CourseReviewController(CourseReviewRepository r,CourseRepository c,EnrollmentRepository e,CurrentUser u){reviews=r;courses=c;enrollments=e;current=u;}
 public record Entry(@NotNull @Min(1) @Max(5) Integer rating,@NotBlank @Size(max=1500) String comment){}
 private Course visible(Long id,User u){Course c=courses.findById(id).orElseThrow(()->new NoSuchElementException("Course not found"));if(!c.isPublished()&&u.getRole()!=Role.ADMIN&&!c.getInstructor().getId().equals(u.getId())&&!enrollments.existsByCourseIdAndStudentId(id,u.getId()))throw new NoSuchElementException("Course not available");return c;}
 private Map<String,Object> view(CourseReview r,Long student){return Map.of("rating",r.getRating(),"comment",r.getComment(),"updatedAt",r.getUpdatedAt(),"mine",r.getStudentId().equals(student));}
 @GetMapping("/{courseId}") public Map<String,Object> list(@PathVariable Long courseId){User u=current.get();visible(courseId,u);var entries=reviews.findByCourseIdOrderByUpdatedAtDesc(courseId);return Map.of("count",entries.size(),"average",entries.stream().mapToInt(CourseReview::getRating).average().orElse(0),"canReview",u.getRole()==Role.STUDENT&&enrollments.existsByCourseIdAndStudentId(courseId,u.getId()),"reviews",entries.stream().map(r->view(r,u.getId())).toList());}
 @PutMapping("/{courseId}") @Transactional public Map<String,Object> save(@PathVariable Long courseId,@Valid @RequestBody Entry e){User u=current.get();visible(courseId,u);if(u.getRole()!=Role.STUDENT)throw new AccessDeniedException("Student access required");enrollments.lockEnrollment(courseId,u.getId()).orElseThrow(()->new AccessDeniedException("Enroll before reviewing"));CourseReview r=reviews.findByCourseIdAndStudentId(courseId,u.getId()).orElseGet(()->new CourseReview(courseId,u.getId(),e.rating(),e.comment().trim()));r.revise(e.rating(),e.comment().trim());return view(reviews.save(r),u.getId());}
 @DeleteMapping("/{courseId}") @Transactional @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long courseId){User u=current.get();visible(courseId,u);reviews.findByCourseIdAndStudentId(courseId,u.getId()).ifPresent(reviews::delete);}
}
