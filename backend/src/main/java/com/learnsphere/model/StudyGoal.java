package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="study_goals")
public class StudyGoal {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private Long studentId;
 @Column(nullable=false,length=200) private String title;
 @Column(nullable=false) private LocalDate dueDate;
 private boolean completed;
 public StudyGoal(){}
 public StudyGoal(Long studentId,String title,LocalDate dueDate){this.studentId=studentId;this.title=title;this.dueDate=dueDate;}
 public Long getId(){return id;}
 public String getTitle(){return title;}
 public LocalDate getDueDate(){return dueDate;}
 public boolean isCompleted(){return completed;}
 public void setCompleted(boolean value){completed=value;}
 public void revise(String title,LocalDate date){this.title=title;this.dueDate=date;}
}
