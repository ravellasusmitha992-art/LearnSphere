package com.learnsphere.controller;
import com.learnsphere.model.*;import com.learnsphere.repo.*;import com.learnsphere.service.CurrentUser;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestController @RequestMapping("/api/dashboard") public class DashboardController {
 private final CurrentUser current;private final CourseRepository courses;private final EnrollmentRepository enrollments;private final UserRepository users;
 public DashboardController(CurrentUser u,CourseRepository c,EnrollmentRepository e,UserRepository r){current=u;courses=c;enrollments=e;users=r;}
 @GetMapping public Map<String,Object> summary(){User u=current.get();Map<String,Object> m=new LinkedHashMap<>();m.put("name",u.getFullName());m.put("role",u.getRole().name());m.put("totalCourses",courses.count());m.put("totalUsers",u.getRole()==Role.ADMIN?users.count():0);m.put("myEnrollments",u.getRole()==Role.STUDENT?enrollments.findByStudentIdOrderByEnrolledAtDesc(u.getId()).size():0);m.put("myCourses",u.getRole()==Role.INSTRUCTOR?courses.findByInstructorIdOrderByCreatedAtDesc(u.getId()).size():0);m.put("totalEnrollments",u.getRole()==Role.INSTRUCTOR?courses.findByInstructorIdOrderByCreatedAtDesc(u.getId()).stream().mapToLong(c->enrollments.countByCourseId(c.getId())).sum():0);return m;}
}
