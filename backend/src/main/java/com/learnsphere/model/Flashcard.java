package com.learnsphere.model;
import jakarta.persistence.*;
@Entity @Table(name="flashcards")
public class Flashcard {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private Long studentId;
 @Column(nullable=false,length=120) private String topic;
 @Column(nullable=false,length=1000) private String question;
 @Column(nullable=false,length=3000) private String answer;
 private boolean mastered;
 protected Flashcard(){}
 public Flashcard(Long studentId,String topic,String question,String answer){this.studentId=studentId;revise(topic,question,answer);}
 public void revise(String topic,String question,String answer){this.topic=topic;this.question=question;this.answer=answer;this.mastered=false;}
 public Long getId(){return id;} public String getTopic(){return topic;} public String getQuestion(){return question;} public String getAnswer(){return answer;} public boolean isMastered(){return mastered;} public void setMastered(boolean value){mastered=value;}
}
