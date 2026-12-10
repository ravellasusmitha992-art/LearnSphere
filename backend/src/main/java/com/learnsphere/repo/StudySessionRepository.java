package com.learnsphere.repo;
import com.learnsphere.model.StudySession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface StudySessionRepository extends JpaRepository<StudySession,Long>{
 List<StudySession> findByStudentIdOrderByStudyDateDescIdDesc(Long studentId);
 List<StudySession> findByStudentIdAndStudyDateBetweenOrderByStudyDateAsc(Long studentId,java.time.LocalDate from,java.time.LocalDate to);
 Optional<StudySession> findByIdAndStudentId(Long id,Long studentId);
}
