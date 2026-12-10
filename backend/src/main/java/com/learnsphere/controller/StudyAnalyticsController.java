package com.learnsphere.controller;
import com.learnsphere.model.*;
import com.learnsphere.repo.*;
import com.learnsphere.service.CurrentUser;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.*;
@RestController @RequestMapping("/api/study-analytics") @Transactional(readOnly=true)
public class StudyAnalyticsController {
 private final StudySessionRepository sessions;private final FlashcardRepository cards;private final StudyGoalRepository goals;private final CurrentUser current;
 public StudyAnalyticsController(StudySessionRepository sessions,FlashcardRepository cards,StudyGoalRepository goals,CurrentUser current){this.sessions=sessions;this.cards=cards;this.goals=goals;this.current=current;}
 @GetMapping public Map<String,Object> summary(@RequestParam(defaultValue="7") int days,@RequestParam(required=false) LocalDate end){
  User u=current.get();if(u.getRole()!=Role.STUDENT)throw new AccessDeniedException("Student access required");
  if(days!=7&&days!=30&&days!=90)throw new IllegalArgumentException("Choose 7, 30 or 90 days");
  if(end==null)end=LocalDate.now();if(end.isAfter(LocalDate.now()))throw new IllegalArgumentException("Ending date cannot be in the future");LocalDate start=end.minusDays(days-1);Long id=u.getId();
  Map<LocalDate,Long> daily=new LinkedHashMap<>();Map<String,Long> topics=new TreeMap<>();
  for(int i=0;i<days;i++)daily.put(start.plusDays(i),0L);
  var entries=sessions.findByStudentIdAndStudyDateBetweenOrderByStudyDateAsc(id,start,end);
  for(StudySession s:entries){daily.merge(s.getStudyDate(),(long)s.getMinutes(),Long::sum);topics.merge(s.getTopic(),(long)s.getMinutes(),Long::sum);}
  var goalList=goals.findByStudentIdOrderByDueDateAscIdAsc(id);
  Map<String,Object> result=new LinkedHashMap<>();result.put("daily",daily);result.put("topics",topics);result.put("minutes",daily.values().stream().mapToLong(Long::longValue).sum());result.put("activeDays",daily.values().stream().filter(v->v>0).count());result.put("sessions",entries.size());result.put("cards",cards.countByStudentId(id));result.put("mastered",cards.countByStudentIdAndMasteredTrue(id));result.put("goals",goalList.size());result.put("completedGoals",goalList.stream().filter(StudyGoal::isCompleted).count());return result;
 }
}
