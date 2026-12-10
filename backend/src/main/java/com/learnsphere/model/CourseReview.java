package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="course_reviews",uniqueConstraints=@UniqueConstraint(columnNames={"course_id","student_id"}))
public class CourseReview {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(name="course_id",nullable=false) private Long courseId;
 @Column(name="student_id",nullable=false) private Long studentId;
 @Column(nullable=false) private int rating;
 @Column(nullable=false,length=1500) private String comment;
 @Column(nullable=false) private LocalDateTime updatedAt;
 protected CourseReview(){}
 public CourseReview(Long courseId,Long studentId,int rating,String comment){this.courseId=courseId;this.studentId=studentId;revise(rating,comment);}
 public void revise(int rating,String comment){this.rating=rating;this.comment=comment;this.updatedAt=LocalDateTime.now();}
 public Long getStudentId(){return studentId;} public int getRating(){return rating;} public String getComment(){return comment;} public LocalDateTime getUpdatedAt(){return updatedAt;}
}
