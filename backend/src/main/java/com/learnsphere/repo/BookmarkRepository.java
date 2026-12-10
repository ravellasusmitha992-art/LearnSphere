package com.learnsphere.repo;
import com.learnsphere.model.Bookmark;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface BookmarkRepository extends JpaRepository<Bookmark,Long> {
 List<Bookmark> findByStudentIdOrderByCreatedAtDesc(Long studentId);
 boolean existsByStudentIdAndCourseId(Long studentId,Long courseId);
 void deleteByCourseId(Long courseId);
 void deleteByStudentIdAndCourseId(Long studentId,Long courseId);
}
