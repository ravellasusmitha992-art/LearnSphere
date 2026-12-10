package com.learnsphere.repo;
import com.learnsphere.model.LearningJournal;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
public interface LearningJournalRepository extends JpaRepository<LearningJournal,Long>{
 List<LearningJournal> findByStudentIdOrderByEntryDateAscIdAsc(Long studentId);
 Optional<LearningJournal> findByIdAndStudentId(Long id,Long studentId);
}
