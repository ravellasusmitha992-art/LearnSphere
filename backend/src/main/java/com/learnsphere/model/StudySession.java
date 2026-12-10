package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="study_sessions")
public class StudySession {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private Long studentId;
 @Column(nullable=false,length=150) private String topic;
 @Column(nullable=false) private LocalDate studyDate;
 @Column(nullable=false) private int minutes;
 protected StudySession(){}
 public StudySession(Long studentId,String topic,LocalDate date,int minutes){this.studentId=studentId;revise(topic,date,minutes);}
 public void revise(String topic,LocalDate date,int minutes){this.topic=topic;this.studyDate=date;this.minutes=minutes;}
 public Long getId(){return id;}
 public String getTopic(){return topic;}
 public LocalDate getStudyDate(){return studyDate;}
 public int getMinutes(){return minutes;}
}
