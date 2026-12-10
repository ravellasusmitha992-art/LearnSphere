package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="study_milestones")
public class StudyMilestone {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private Long studentId;
 @Column(nullable=false,length=160) private String title;
 @Column(nullable=false,length=2000) private String description;
 @Column(nullable=false) private LocalDate targetDate;
 @Column(nullable=false) private boolean completed;
 protected StudyMilestone(){}
 public StudyMilestone(Long studentId,String title,String description,LocalDate targetDate){this.studentId=studentId;revise(title,description,targetDate);}
 public void revise(String title,String description,LocalDate targetDate){this.title=title;this.description=description;this.targetDate=targetDate;}
 public Long getId(){return id;}
 public String getTitle(){return title;}
 public String getDescription(){return description;}
 public LocalDate getTargetDate(){return targetDate;}
 public boolean isCompleted(){return completed;}
 public void setCompleted(boolean value){completed=value;}
}
