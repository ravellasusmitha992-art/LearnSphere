package com.learnsphere.repo;
import com.learnsphere.model.CourseReview;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface CourseReviewRepository extends JpaRepository<CourseReview,Long>{
 List<CourseReview> findByCourseIdOrderByUpdatedAtDesc(Long courseId);
 Optional<CourseReview> findByCourseIdAndStudentId(Long courseId,Long studentId);
}
