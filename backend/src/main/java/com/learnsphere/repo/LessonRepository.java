package com.learnsphere.repo;
import com.learnsphere.model.Lesson; import java.util.List; import org.springframework.data.jpa.repository.JpaRepository;
public interface LessonRepository extends JpaRepository<Lesson,Long>{boolean existsByCourseIdAndSequenceNumberAndIdNot(Long courseId,Integer sequenceNumber,Long id);boolean existsByCourseIdAndSequenceNumber(Long courseId,Integer sequenceNumber);long countByCourseId(Long id);List<Lesson> findByCourseIdOrderBySequenceNumberAsc(Long id);}
