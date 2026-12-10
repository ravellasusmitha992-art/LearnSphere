package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.Instant;
@Entity @Table(name="course_bookmarks", uniqueConstraints=@UniqueConstraint(columnNames={"student_id","course_id"}))
public class Bookmark {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(name="student_id",nullable=false) private Long studentId;
 @Column(name="course_id",nullable=false) private Long courseId;
 @Column(nullable=false) private Instant createdAt=Instant.now();
 public Bookmark() {}
 public Bookmark(Long studentId,Long courseId){this.studentId=studentId;this.courseId=courseId;}
 public Long getCourseId(){return courseId;}
 public Long getId(){return id;}
 public Instant getCreatedAt(){return createdAt;}
}
