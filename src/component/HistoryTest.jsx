import { useEffect, useState } from 'react';
import { Container, Card, Button, Badge } from 'react-bootstrap';

function HistoryTest() {
  const [history, setHistory] = useState([]);
  const [selectedAttempt, setSelectedAttempt] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('gplx_history') || '[]');
    setHistory(saved);
  }, []);

  const handleClearHistory = () => {
    localStorage.removeItem('gplx_history');
    setHistory([]);
    setSelectedAttempt(null);
  };

  if (history.length === 0) {
    return (
      <Container className="my-3">
        <p className="text-muted">Chưa có lịch sử làm bài thi thử nào.</p>
      </Container>
    );
  }

  return (
    <Container className="my-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Lịch sử thi thử ({history.length} lần)</h5>
        <Button variant="outline-danger" size="sm" onClick={handleClearHistory}>
          Xóa lịch sử
        </Button>
      </div>

      {selectedAttempt && (
        <Card className="mb-4 p-3 border-primary shadow-sm">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <strong>Chi tiết lần thi:</strong> {selectedAttempt.date} —{' '}
              <span className="text-primary fw-bold">
                {selectedAttempt.correct}/{selectedAttempt.total} câu đúng
              </span>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSelectedAttempt(null)}
            >
              Đóng chi tiết
            </Button>
          </div>

          {selectedAttempt.details.map((item, idx) => (
            <div key={item.qId ?? idx} className="mb-3 pb-2 border-bottom">
              <div className="fw-semibold">
                Câu {idx + 1}: {item.question}
              </div>
              <div className="small mt-1">
                Bạn chọn:{' '}
                <span className={item.isCorrect ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                  {item.chosenKey || 'Chưa chọn'}
                </span>{' '}
                | Đáp án đúng:{' '}
                <span className="text-success fw-bold">{item.answerKey}</span>
              </div>
            </div>
          ))}
        </Card>
      )}

      {history.map((item, index) => {
        const isPassed = item.correct >= 21;

        return (
          <Card key={item.id} className="mb-2 p-3 shadow-sm">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div>
                <strong>Lần #{history.length - index}</strong>{' '}
                <span className="text-muted small">({item.date})</span>
                <div className="mt-1">
                  Kết quả:{' '}
                  <strong>
                    {item.correct} / {item.total}
                  </strong>{' '}
                  câu đúng{' '}
                  <Badge bg={isPassed ? 'success' : 'danger'} className="ms-1">
                    {isPassed ? 'Đạt' : 'Chưa đạt'}
                  </Badge>
                </div>
              </div>

              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => setSelectedAttempt(item)}
              >
                Xem chi tiết
              </Button>
            </div>
          </Card>
        );
      })}
    </Container>
  );
}

export default HistoryTest;