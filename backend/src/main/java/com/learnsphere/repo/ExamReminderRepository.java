package com.learnsphere.repo;
import com.learnsphere.model.ExamReminder;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
public interface ExamReminderRepository extends JpaRepository<ExamReminder,Long>{
 List<ExamReminder> findByStudentIdOrderByExamDateAscIdAsc(Long studentId);
 Optional<ExamReminder> findByIdAndStudentId(Long id,Long studentId);
}
