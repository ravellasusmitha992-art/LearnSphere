package com.learnsphere.repo;
import com.learnsphere.model.StudyMilestone;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
public interface StudyMilestoneRepository extends JpaRepository<StudyMilestone,Long>{
 List<StudyMilestone> findByStudentIdOrderByTargetDateAscIdAsc(Long studentId);
 Optional<StudyMilestone> findByIdAndStudentId(Long id,Long studentId);
}
