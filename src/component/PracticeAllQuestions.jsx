import {useEffect, useState} from 'react'
import {Alert, Card, Container} from 'react-bootstrap'
function PracticeAllQuestions() {
  const [question, setQuestion] = useState([]);
  const [error, setError] = useState('');
  
  const NUMBER_TO_KEY = {
    '1' : 'A',
    '2' : 'B',
    '3' : 'C',
    '4' : 'D',
    '5' : 'E',
  }
  const showAllQuestion = async (e) => {
    try{
    const response = await fetch(`http://localhost:9999/question`);
    const questions = await response.json();
    setQuestion(questions);
    }catch(err){
      setError('Không thể kết nối tới server');
    }
  }

  useEffect(() => {
    showAllQuestion();
  },[]);

  if(error) return <Alert variant='danger' className='m-3'>{error}</Alert>;
  return (
    <Container>
      <h4 className='mb-4'>Tất cả câu hỏi ({question.length})</h4>
      {question.map((q, index) =>{
        const answerKey = NUMBER_TO_KEY[String(q.correctAnswer)] || q.correctAnswer;
        const options = Object.entries(q.options || {});
        return(
        <Card key={q.id ?? index} className='mb-3 p-3'>
          <h6>Câu {index + 1}: {q.question}</h6>
          
          {options.map(([key, text]) => 
            text !== '' && text != null ? (
              <div key={key} className={key === answerKey ? 'text-success fw-bold' : ''}>
                {key} :{text}
              </div>
            ): null
          )}
          <div className='mt-2 text-success'>
            Dáp án đúng: <b>{answerKey}</b>
          </div>
        </Card>
      )
      })}
    </Container>
  )
}

export default PracticeAllQuestions