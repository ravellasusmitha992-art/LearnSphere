import PersonalTimeline from '../components/PersonalTimeline';
export default function ExamReminders(){
 return <PersonalTimeline endpoint="/exam-reminders" heading="Exam planner" description="Track upcoming exams and preparation status." detailKey="syllabus" detailLabel="Syllabus / preparation notes" dateKey="examDate" dateLabel="Exam date" doneLabel="Prepared" />;
}
