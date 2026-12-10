package com.learnsphere.repo;
import com.learnsphere.model.Lesson; import java.util.List; import org.springframework.data.jpa.repository.JpaRepository;
public interface LessonRepository extends JpaRepository<Lesson,Long>{long countByCourseId(Long id);List<Lesson> findByCourseIdOrderBySequenceNumberAsc(Long id);}
