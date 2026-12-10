package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="enrollments",uniqueConstraints=@UniqueConstraint(columnNames={"course_id","student_id"}))
public class Enrollment {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) private Course course;
 @ManyToOne(optional=false) private User student;
 @Enumerated(EnumType.STRING) private EnrollmentStatus status=EnrollmentStatus.ACTIVE;
 private LocalDateTime enrolledAt=LocalDateTime.now();
 public Long getId(){return id;} public Course getCourse(){return course;} public void setCourse(Course v){course=v;}
 public User getStudent(){return student;} public void setStudent(User v){student=v;} public EnrollmentStatus getStatus(){return status;} public void setStatus(EnrollmentStatus v){status=v;}
 public LocalDateTime getEnrolledAt(){return enrolledAt;}
}
