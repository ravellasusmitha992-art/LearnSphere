package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="study_notes") public class StudyNote {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) private User student;
 @Column(nullable=false) private String title;
 @Column(nullable=false,length=6000) private String body;
 private LocalDateTime updatedAt=LocalDateTime.now();
 public Long getId(){return id;} public User getStudent(){return student;} public void setStudent(User s){student=s;}
 public String getTitle(){return title;} public void setTitle(String s){title=s;}
 public String getBody(){return body;} public void setBody(String s){body=s;}
 public LocalDateTime getUpdatedAt(){return updatedAt;}
 @PreUpdate void touch(){updatedAt=LocalDateTime.now();}
}
