package com.learnsphere.service;

import com.learnsphere.repo.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import java.time.LocalDate;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AgendaServiceTest {

    private StudyTaskRepository tasks;
    private ExamReminderRepository exams;
    private StudyGoalRepository goals;
    private StudyMilestoneRepository milestones;
    private AgendaService service;

    @BeforeEach
    void setup() {
        tasks = mock(StudyTaskRepository.class);
        exams = mock(ExamReminderRepository.class);
        goals = mock(StudyGoalRepository.class);
        milestones = mock(StudyMilestoneRepository.class);
        service = new AgendaService(tasks, exams, goals, milestones);
    }

    @Test
    void rejectsReversedDateRange() {
        LocalDate start = LocalDate.of(2026, 1, 10);
        assertThrows(IllegalArgumentException.class,
            () -> service.between(1L, start, start.minusDays(1)));
        verifyNoInteractions(tasks, exams, goals, milestones);
    }

    @Test
    void rejectsExcessiveDateRange() {
        LocalDate start = LocalDate.of(2026, 1, 1);
        assertThrows(IllegalArgumentException.class,
            () -> service.between(1L, start, start.plusDays(91)));
    }

    @Test
    void returnsEmptyAgendaWhenNoEventsExist() {
        LocalDate start = LocalDate.of(2026, 1, 1);
        LocalDate end = start.plusDays(7);

        when(tasks.findByStudentIdAndPlannedDateBetween(1L,start,end))
            .thenReturn(List.of());
        when(exams.findByStudentIdAndExamDateBetween(1L,start,end))
            .thenReturn(List.of());
        when(goals.findByStudentIdAndDueDateBetween(1L,start,end))
            .thenReturn(List.of());
        when(milestones.findByStudentIdAndTargetDateBetween(1L,start,end))
            .thenReturn(List.of());

        assertTrue(service.between(1L,start,end).isEmpty());

        verify(tasks).findByStudentIdAndPlannedDateBetween(1L,start,end);
        verify(exams).findByStudentIdAndExamDateBetween(1L,start,end);
        verify(goals).findByStudentIdAndDueDateBetween(1L,start,end);
        verify(milestones).findByStudentIdAndTargetDateBetween(1L,start,end);
    }
}
