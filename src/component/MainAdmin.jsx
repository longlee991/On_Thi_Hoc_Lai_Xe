import { useEffect, useState } from 'react';
import { Container, Card, Form, Button, Table, Badge, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const EMPTY_FORM = {
  question: '',
  optionA: '',
  optionB: '',
  optionC: '',
  optionD: '',
  correctAnswer: '1',
  questionType: 'Không điểm liệt',
};

const NUM_TO_KEY = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };

function MainAdmin() {
  const [questions, setQuestions] = useState([]);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  const fetchQuestions = async () => {
    const res = await fetch('http://localhost:9999/question');
    const data = await res.json();
    setQuestions(data);
  };

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user') || 'null');
    if (!savedUser || savedUser.role !== 'admin') {
      navigate('/login');
      return;
    }
    fetchQuestions();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      question: formData.question,
      options: {
        A: formData.optionA,
        B: formData.optionB,
        C: formData.optionC,
        D: formData.optionD,
      },
      correctAnswer: formData.correctAnswer,
      questionType: formData.questionType,
    };

    if (editingId !== null) {
      await fetch(`http://localhost:9999/question/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: editingId, ...payload }),
      });
    } else {
      await fetch('http://localhost:9999/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }

    setFormData(EMPTY_FORM);
    setEditingId(null);
    fetchQuestions();
  };

  const handleEdit = (q) => {
    setEditingId(q.id);
    setFormData({
      question: q.question || '',
      optionA: q.options?.A || '',
      optionB: q.options?.B || '',
      optionC: q.options?.C || '',
      optionD: q.options?.D || '',
      correctAnswer: String(q.correctAnswer || '1'),
      questionType: q.questionType || 'Không điểm liệt',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa câu hỏi này?')) return;
    await fetch(`http://localhost:9999/question/${id}`, {
      method: 'DELETE',
    });
    fetchQuestions();
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <Container className="my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary mb-0">Trang Quản Trị - Quản lý câu hỏi GPLX</h2>
        <Button variant="outline-danger" onClick={handleLogout}>
          Đăng xuất
        </Button>
      </div>

      <Card className="p-3 mb-4 shadow-sm">
        <h5 className="mb-3">
          {editingId !== null ? `Sửa câu hỏi #${editingId}` : 'Thêm câu hỏi mới'}
        </h5>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Nội dung câu hỏi</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="question"
              value={formData.question}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Row className="g-2 mb-3">
            <Col md={6}>
              <Form.Control
                name="optionA"
                placeholder="Đáp án A"
                value={formData.optionA}
                onChange={handleChange}
                required
              />
            </Col>
            <Col md={6}>
              <Form.Control
                name="optionB"
                placeholder="Đáp án B"
                value={formData.optionB}
                onChange={handleChange}
                required
              />
            </Col>
            <Col md={6}>
              <Form.Control
                name="optionC"
                placeholder="Đáp án C"
                value={formData.optionC}
                onChange={handleChange}
              />
            </Col>
            <Col md={6}>
              <Form.Control
                name="optionD"
                placeholder="Đáp án D"
                value={formData.optionD}
                onChange={handleChange}
              />
            </Col>
          </Row>

          <Row className="g-2 mb-3">
            <Col md={6}>
              <Form.Label>Đáp án đúng</Form.Label>
              <Form.Select
                name="correctAnswer"
                value={formData.correctAnswer}
                onChange={handleChange}
              >
                <option value="1">A</option>
                <option value="2">B</option>
                <option value="3">C</option>
                <option value="4">D</option>
              </Form.Select>
            </Col>

            <Col md={6}>
              <Form.Label>Loại câu hỏi</Form.Label>
              <Form.Select
                name="questionType"
                value={formData.questionType}
                onChange={handleChange}
              >
                <option value="Không điểm liệt">Không điểm liệt</option>
                <option value="Điểm liệt">Điểm liệt</option>
              </Form.Select>
            </Col>
          </Row>

          <div className="d-flex gap-2">
            <Button type="submit" variant={editingId !== null ? 'warning' : 'success'}>
              {editingId !== null ? 'Cập nhật câu hỏi' : 'Thêm câu hỏi'}
            </Button>
            {editingId !== null && (
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setEditingId(null);
                  setFormData(EMPTY_FORM);
                }}
              >
                Hủy sửa
              </Button>
            )}
          </div>
        </Form>
      </Card>

      <Table bordered hover responsive className="bg-white shadow-sm">
        <thead className="table-light">
          <tr>
            <th style={{ width: '60px' }}>ID</th>
            <th>Câu hỏi & Các đáp án</th>
            <th style={{ width: '110px' }}>Đáp án đúng</th>
            <th style={{ width: '150px' }}>Loại</th>
            <th style={{ width: '140px' }}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {questions.map((q) => {
            const ansKey = NUM_TO_KEY[String(q.correctAnswer)] || q.correctAnswer;
            return (
              <tr key={q.id}>
                <td>{q.id}</td>
                <td>
                  <div className="fw-semibold mb-1">{q.question}</div>
                  <small className="text-muted">
                    {Object.entries(q.options || {})
                      .filter(([, text]) => text)
                      .map(([k, text]) => `${k}. ${text}`)
                      .join(' | ')}
                  </small>
                </td>
                <td className="text-success fw-bold text-center">{ansKey}</td>
                <td>
                  <Badge bg={q.questionType === 'Điểm liệt' ? 'danger' : 'secondary'}>
                    {q.questionType}
                  </Badge>
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <Button size="sm" variant="warning" onClick={() => handleEdit(q)}>
                      Sửa
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(q.id)}>
                      Xóa
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </Container>
  );
}

export default MainAdmin;