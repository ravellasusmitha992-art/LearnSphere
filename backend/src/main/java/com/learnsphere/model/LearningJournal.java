package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="learning_journal")
public class LearningJournal {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private Long studentId;
 @Column(nullable=false,length=160) private String title;
 @Column(nullable=false,length=2000) private String reflection;
 @Column(nullable=false) private LocalDate entryDate;
 @Column(nullable=false) private boolean completed;
 protected LearningJournal(){}
 public LearningJournal(Long studentId,String title,String reflection,LocalDate entryDate){this.studentId=studentId;revise(title,reflection,entryDate);}
 public void revise(String title,String reflection,LocalDate entryDate){this.title=title;this.reflection=reflection;this.entryDate=entryDate;}
 public Long getId(){return id;}
 public String getTitle(){return title;}
 public String getReflection(){return reflection;}
 public LocalDate getEntryDate(){return entryDate;}
 public boolean isCompleted(){return completed;}
 public void setCompleted(boolean value){completed=value;}
}
