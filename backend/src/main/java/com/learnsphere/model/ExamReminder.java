package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="exam_reminders")
public class ExamReminder {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private Long studentId;
 @Column(nullable=false,length=160) private String title;
 @Column(nullable=false,length=2000) private String syllabus;
 @Column(nullable=false) private LocalDate examDate;
 @Column(nullable=false) private boolean completed;
 protected ExamReminder(){}
 public ExamReminder(Long studentId,String title,String syllabus,LocalDate examDate){this.studentId=studentId;revise(title,syllabus,examDate);}
 public void revise(String title,String syllabus,LocalDate examDate){this.title=title;this.syllabus=syllabus;this.examDate=examDate;}
 public Long getId(){return id;}
 public String getTitle(){return title;}
 public String getSyllabus(){return syllabus;}
 public LocalDate getExamDate(){return examDate;}
 public boolean isCompleted(){return completed;}
 public void setCompleted(boolean value){completed=value;}
}
