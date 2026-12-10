package com.learnsphere.model;
import jakarta.persistence.*;
@Entity @Table(name="lessons")
public class Lesson {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) private Course course;
 @Column(nullable=false) private String title;
 @Column(length=6000) private String content;
 private String videoUrl;
 private Integer sequenceNumber;
 public Long getId(){return id;} public Course getCourse(){return course;} public void setCourse(Course v){course=v;}
 public String getTitle(){return title;} public void setTitle(String v){title=v;} public String getContent(){return content;} public void setContent(String v){content=v;}
 public String getVideoUrl(){return videoUrl;} public void setVideoUrl(String v){videoUrl=v;} public Integer getSequenceNumber(){return sequenceNumber;} public void setSequenceNumber(Integer v){sequenceNumber=v;}
}
