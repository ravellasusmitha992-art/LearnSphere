import PersonalTimeline from '../components/PersonalTimeline';
export default function Journal(){
 return <PersonalTimeline endpoint="/journal" heading="Learning journal" description="Reflect on what you learned and what to revisit." detailKey="reflection" detailLabel="Reflection" dateKey="entryDate" dateLabel="Entry date" doneLabel="Reviewed" />;
}
