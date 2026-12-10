import PersonalTimeline from '../components/PersonalTimeline';
export default function Milestones(){
 return <PersonalTimeline endpoint="/milestones" heading="Study milestones" description="Track longer-term learning achievements." detailKey="description" detailLabel="Milestone details" dateKey="targetDate" dateLabel="Target date" doneLabel="Achieved" />;
}
