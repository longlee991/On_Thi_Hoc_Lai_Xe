import {Container, Row, Col, Button} from 'react-bootstrap';
import {useState, useEffect} from 'react';
import PracticeAllQuestions from './PracticeAllQuestions';
import Practice25RandomQuestions from './Practice25RandomQuestions';
import HistoryTest from './HistoryTest';

function Home() {
    const [activeTab, setActiveTab] = useState('all');

    const menuButton = [
      {id: 'all', label: 'Ôn tất cả câu trắc nhiệm'},
      {id: 'random', label: 'Ôn 25 câu ngẫu nhiên'},
      {id: 'result', label: 'Lịch sử thi'}
    ]

  return (
    <>
      <div>
          <Row>
            <h1 className='text-center text-primary mt-3 mb-5'>Câu hỏi trắc nhiệm ôn thi GPLX</h1>
          </Row>
          <Row className='gap-3 justify-content-center'>
            <div style={{display: 'flex', justifyContent: 'space-around', gap: '20px', marginBottom: '40px'}}>
              {menuButton.map((btn) => (
                <Button
                  key={btn.id}
                  onClick={() => setActiveTab(btn.id)}
                  style={{
                    flex: 1,
                    padding: '20px',
                    fontSize: '10px',
                    color: 'while',
                    borderRadius: '8px',

                  }}>
                    {btn.label}
                </Button>
              ))}
            </div>
            <div style={{padding: '20px', borderTop: '1px solid'}}>
              {activeTab === 'all' && <PracticeAllQuestions />}
              {activeTab === 'random' && <Practice25RandomQuestions/>}
              {activeTab === 'result' && <HistoryTest/>}
            </div>
          </Row>
      </div>
    </>
  )
}

export default Home;
