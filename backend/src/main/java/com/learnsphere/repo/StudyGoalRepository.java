package com.learnsphere.repo;
import com.learnsphere.model.StudyGoal;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface StudyGoalRepository extends JpaRepository<StudyGoal,Long>{
 List<StudyGoal> findByStudentIdOrderByDueDateAscIdAsc(Long studentId);
 Optional<StudyGoal> findByIdAndStudentId(Long id,Long studentId);
}
