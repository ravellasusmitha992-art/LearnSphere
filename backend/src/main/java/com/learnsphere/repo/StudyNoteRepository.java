package com.learnsphere.repo;
import com.learnsphere.model.StudyNote;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface StudyNoteRepository extends JpaRepository<StudyNote,Long>{
 List<StudyNote> findByStudentIdOrderByUpdatedAtDesc(Long id);
 Optional<StudyNote> findByIdAndStudentId(Long id,Long studentId);
}
