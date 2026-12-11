import {useState} from 'react';
import {nextReview} from '../utils/revisionSchedule';
import {localDate} from '../utils/studyDates';
export default function RevisionCalculator(){
  const [date,setDate]=useState(()=>localDate());
  const [rating,setRating]=useState('good');
  const [repetitions,setRepetitions]=useState(0);
  let result;
  try {result=nextReview(date,rating,repetitions);} catch {result=null;}
  return <section className="panel">
    <h2>Revision interval calculator</h2>
    <p>Estimate a next review date; this does not save or change your flashcards.</p>
    <label>Review date<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
    <label>Recall quality<select value={rating} onChange={e=>setRating(e.target.value)}>
      <option value="again">Again</option><option value="hard">Hard</option><option value="good">Good</option><option value="easy">Easy</option>
    </select></label>
    <label>Previous successful reviews<input type="number" min="0" max="100" value={repetitions} onChange={e=>setRepetitions(Math.max(0,Math.min(100,Math.floor(Number(e.target.value)||0))))}/></label>
    {result?<p role="status">Next review: {result.date} ({result.interval} days)</p>:<p role="alert">Choose a valid date.</p>}
  </section>;
}
