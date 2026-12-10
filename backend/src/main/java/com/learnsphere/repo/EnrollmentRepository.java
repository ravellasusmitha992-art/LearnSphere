package com.learnsphere.repo;
import com.learnsphere.model.Enrollment; import java.util.List; import org.springframework.data.jpa.repository.JpaRepository;
public interface EnrollmentRepository extends JpaRepository<Enrollment,Long>{List<Enrollment> findByCourseIdOrderByEnrolledAtDesc(Long id);List<Enrollment> findByStudentIdOrderByEnrolledAtDesc(Long id);boolean existsByCourseIdAndStudentId(Long courseId,Long studentId);long countByCourseId(Long id);java.util.Optional<Enrollment> findByCourseIdAndStudentId(Long courseId,Long studentId);}
