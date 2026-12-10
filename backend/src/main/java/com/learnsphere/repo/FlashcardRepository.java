package com.learnsphere.repo;
import com.learnsphere.model.Flashcard;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface FlashcardRepository extends JpaRepository<Flashcard,Long>{
 List<Flashcard> findByStudentIdOrderByIdDesc(Long studentId);
 long countByStudentId(Long studentId);
 long countByStudentIdAndMasteredTrue(Long studentId);
 Optional<Flashcard> findByIdAndStudentId(Long id,Long studentId);
}
