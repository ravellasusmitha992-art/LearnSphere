package com.learnsphere.model;
import jakarta.persistence.*;
@Entity @Table(name="learning_resources")
public class LearningResource {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private Long studentId;
 @Column(nullable=false,length=160) private String title;
 @Column(nullable=false,length=1000) private String url;
 @Column(nullable=false,length=100) private String category;
 private boolean reviewed;
 protected LearningResource(){}
 public LearningResource(Long studentId,String title,String url,String category){this.studentId=studentId;revise(title,url,category);}
 public void revise(String title,String url,String category){this.title=title;this.url=url;this.category=category;}
 public Long getId(){return id;} public String getTitle(){return title;} public String getUrl(){return url;} public String getCategory(){return category;} public boolean isReviewed(){return reviewed;} public void setReviewed(boolean value){reviewed=value;}
}
