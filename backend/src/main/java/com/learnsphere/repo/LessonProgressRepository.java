package com.learnsphere.repo;
import com.learnsphere.model.LessonProgress; import java.util.List; import org.springframework.data.jpa.repository.JpaRepository;
public interface LessonProgressRepository extends JpaRepository<LessonProgress,Long>{void deleteByLessonIdAndStudentId(Long lessonId,Long studentId);boolean existsByLessonId(Long lessonId);List<LessonProgress> findByStudentId(Long id);long countByLessonCourseIdAndStudentId(Long courseId,Long studentId);boolean existsByLessonIdAndStudentId(Long lessonId,Long studentId);}
