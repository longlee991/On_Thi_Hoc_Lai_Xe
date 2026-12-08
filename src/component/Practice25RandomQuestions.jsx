import React, { useState, useEffect } from 'react'
import {Card} from 'react-bootstrap';
function Practice25RandomQuestions() {
    const [questions, setQuestions] = useState([]);

    useEffect(() =>{
        fetch(`http://localhost:9999/question`).
        then((res) => res.json()).
        then((data) => setQuestions(data))
    },[])
    return (
    <div>
        {questions?.map((q) =>
        <Card key={q.id}>
            <Card.Header>{q.questions}</Card.Header>
        </Card>)}
    </div>
  )
}

export default Practice25RandomQuestions