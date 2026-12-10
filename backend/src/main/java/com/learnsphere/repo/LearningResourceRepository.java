package com.learnsphere.repo;
import com.learnsphere.model.LearningResource;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface LearningResourceRepository extends JpaRepository<LearningResource,Long>{
 List<LearningResource> findByStudentIdOrderByIdDesc(Long studentId);
 Optional<LearningResource> findByIdAndStudentId(Long id,Long studentId);
}
