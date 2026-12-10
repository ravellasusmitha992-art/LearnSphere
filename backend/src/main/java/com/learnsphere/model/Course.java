package com.learnsphere.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="courses")
public class Course {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String title;
 @Column(nullable=false) private String category;
 @Column(length=4000) private String description;
 private String level;
 private String thumbnailUrl;
 private Integer durationHours;
 private boolean published=true;
 @ManyToOne(optional=false) private User instructor;
 private LocalDateTime createdAt=LocalDateTime.now();
 public Long getId(){return id;} public String getTitle(){return title;} public void setTitle(String v){title=v;}
 public String getCategory(){return category;} public void setCategory(String v){category=v;} public String getDescription(){return description;} public void setDescription(String v){description=v;}
 public String getLevel(){return level;} public void setLevel(String v){level=v;} public String getThumbnailUrl(){return thumbnailUrl;} public void setThumbnailUrl(String v){thumbnailUrl=v;}
 public Integer getDurationHours(){return durationHours;} public void setDurationHours(Integer v){durationHours=v;} public boolean isPublished(){return published;} public void setPublished(boolean v){published=v;}
 public User getInstructor(){return instructor;} public void setInstructor(User v){instructor=v;} public LocalDateTime getCreatedAt(){return createdAt;}
}
