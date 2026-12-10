package com.learnsphere.repo;
import com.learnsphere.model.LessonProgress; import java.util.List; import org.springframework.data.jpa.repository.JpaRepository;
public interface LessonProgressRepository extends JpaRepository<LessonProgress,Long>{List<LessonProgress> findByStudentId(Long id);long countByLessonCourseIdAndStudentId(Long courseId,Long studentId);boolean existsByLessonIdAndStudentId(Long lessonId,Long studentId);}
