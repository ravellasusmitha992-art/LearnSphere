package com.learnsphere.repo;
import com.learnsphere.model.StudyTask;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface StudyTaskRepository extends JpaRepository<StudyTask,Long>{
 List<StudyTask> findByStudentIdOrderByPlannedDateAscIdAsc(Long studentId);
 Optional<StudyTask> findByIdAndStudentId(Long id,Long studentId);
}
