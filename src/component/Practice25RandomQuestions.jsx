import React, { useState, useEffect } from 'react'
import { Button, Card, Container} from 'react-bootstrap';

function Practice25RandomQuestions() {
    const [questions, setQuestions] = useState([]);
    const [quizQuestions, setQuizQuestions] = useState([]);
    const [userAnswer, setUserAnswer] = useState({});
    const [submitted, setSubmitted] = useState(false);
    // const [loading, setLoading] = useState(true);

    const NUM_TO_KEY = { 1: 'A', 2: 'B', 3: 'C', 4: 'D' };
    const TOTAL_QUESTION = 25;

    function shuffleArray(array) {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i--){
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    const generateNewQuiz = (sourceList) =>{
        const picked = shuffleArray(sourceList).slice(0,TOTAL_QUESTION);
        setQuizQuestions(picked);
        setUserAnswer({});
        setSubmitted(false);
    }

    useEffect(() =>{
        fetch(`http://localhost:9999/question`)
        .then((res) => res.json())
        .then((data) => {
            setQuestions(data);
            generateNewQuiz(data);
        })
        .catch(() => console.log('Lỗi tải danh sách câu hỏi'))
    }, []);

    const handleSelect = (qId, key) => {
        if (submitted) return;
        setUserAnswer((prev) =>({
            ...prev,
            [qId]: key,
        }));
    };

    useEffect(() => {
    if (!submitted || quizQuestions.length === 0) return;

    const historyItem = {
        id: Date.now(),
        date: new Date().toLocaleString('vi-VN'),
        correct: correctAnswer,
        total: quizQuestions.length,
        details: quizQuestions.map((q, idx) => {
            const qId = q.id ?? idx;
            const answerKey = NUM_TO_KEY[q.correctAnswer] || q.correctAnswer;
            const chosenKey = userAnswer[qId] || null;
            return {
            qId,
            question: q.question,
            options: q.options || {},
            chosenKey,
            answerKey,
            isCorrect: chosenKey === answerKey,
            };
        }),
        };

        const existing = JSON.parse(localStorage.getItem('gplx_history') || '[]');
        localStorage.setItem('gplx_history', JSON.stringify([historyItem, ...existing]));
    }, [submitted]);

    const correctAnswer = quizQuestions.reduce((score, q, idx) => {
        const qId = q.id ?? idx;
        const answerKey = NUM_TO_KEY[q.correctAnswer] || q.correctAnswer;
        return userAnswer[qId] === answerKey ? score + 1 : score;
    }, 0);
    return (
    <Container className='my-3'>
        <div className='d-flex flex-wrap justify-content-between align-items-center mb-4 p-3 border gap-2'>
            <div>
                <strong>Đề ôn tập 25 câu ngẫu nhiên</strong>    
            </div>            
        </div>
        <div className='d-flex gap-2'>
            {!submitted ? (
                <Button className='btn btn-success'
                        onClick={() => setSubmitted(true)}>
                    Nộp Bài
                </Button>
            ) : (
                <span>
                    Kết quả: {correctAnswer} / 25 câu đúng
                </span>
            )}

            <Button className='btn btn-outline-primary text-light'
              onClick={() => generateNewQuiz(questions)}        >
                Đổi đề mới
            </Button>
        </div>
        {quizQuestions.map((q,index) => {
            const qId = q.id ?? index;
            const answerKey = NUM_TO_KEY[q.correctAnswer] || q.correctAnswer;
            const chosenKey = userAnswer[qId];
            const options = Object.entries(q.options || {}).filter(
                ([, text]) => text !== '' && text != null
            );
            return (
                <Card key={qId} className='mb-3 p-3 shadow-sm'>
                    <div>
                        <strong>Câu {index + 1}: </strong>{q.question}
                    </div>
                    {options.map(([key, text]) => {
                        const isChosen = chosenKey === key;
                        const isRightOption =key === answerKey;
                        
                        let optionStyle = '';
                        if(submitted) {
                            if(isRightOption) optionStyle = 'text-success fw-bold';
                            else if (isChosen && !isRightOption) optionStyle = 'text-danger fw-bold';
                        }

                        return (
                            <div key={key} className={`form-check mb-1 ${optionStyle}`}>
                                <input
                                    className='form-check-input'
                                    type='radio'
                                    name={`quiz-q-${qId}`}
                                    id={`quiz-q-${qId}-${key}`}
                                    checked={Boolean(isChosen)}
                                    disabled={submitted}
                                    onChange={() => handleSelect(qId, key)}>
                                </input>
                                <label className='form-check-label' htmlFor={`quiz-q-${qId}-${key}`}>
                                    <strong>{key}.</strong>{text}
                                    {submitted && isRightOption && ' (đáp án đúng)'}
                                </label>
                            </div>
                        )
                    })}

                    {submitted && (
                        <div className='mt-2 small'>
                            {chosenKey === answerKey ? (
                                <span className='text-success fw-semibold'>Bạn trả lời đúng</span>
                            ) : (
                                <span className='text-danger fw-semibold'>
                                    Bạn chọn: {chosenKey || 'Chưa chọn'} - đáp án đúng: {answerKey}
                                </span>
                            )}
                        </div>
                    )}
                </Card>
            )
        })}
    </Container>
    
  )
}

export default Practice25RandomQuestions