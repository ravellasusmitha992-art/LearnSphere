package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="lesson_progress",uniqueConstraints=@UniqueConstraint(columnNames={"lesson_id","student_id"}))
public class LessonProgress {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) private Lesson lesson;
 @ManyToOne(optional=false) private User student;
 private LocalDateTime completedAt=LocalDateTime.now();
 public Long getId(){return id;} public Lesson getLesson(){return lesson;} public void setLesson(Lesson v){lesson=v;}
 public User getStudent(){return student;} public void setStudent(User v){student=v;} public LocalDateTime getCompletedAt(){return completedAt;}
}
