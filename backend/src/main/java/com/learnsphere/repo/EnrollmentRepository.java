package com.learnsphere.repo;
import com.learnsphere.model.Enrollment; import java.util.List; import org.springframework.data.jpa.repository.JpaRepository;
public interface EnrollmentRepository extends JpaRepository<Enrollment,Long>{
 @org.springframework.data.jpa.repository.Lock(jakarta.persistence.LockModeType.PESSIMISTIC_WRITE)
 @org.springframework.data.jpa.repository.Query("select e from Enrollment e where e.course.id = :courseId and e.student.id = :studentId")
 java.util.Optional<Enrollment> lockEnrollment(@org.springframework.data.repository.query.Param("courseId") Long courseId,@org.springframework.data.repository.query.Param("studentId") Long studentId);
 List<Enrollment> findByCourseIdOrderByEnrolledAtDesc(Long id);List<Enrollment> findByStudentIdOrderByEnrolledAtDesc(Long id);boolean existsByCourseIdAndStudentId(Long courseId,Long studentId);long countByCourseId(Long id);java.util.Optional<Enrollment> findByCourseIdAndStudentId(Long courseId,Long studentId);}
