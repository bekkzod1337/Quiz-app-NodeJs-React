import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Typography,
  Box,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  CircularProgress,
} from '@mui/material';

const TestDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [answerStatus, setAnswerStatus] = useState(null);

  useEffect(() => {
    const fetchTest = async () => {
      try {
        const response = await fetch(`http://localhost:3001/tests/${id}`);
        if (!response.ok) {
          throw new Error('Test not found');
        }
        const data = await response.json();
        setTest(data);
        setIsLoading(false);
      } catch (err) {
        setIsLoading(false);
      }
    };

    fetchTest();
  }, [id]);

  const startTest = () => {
    setIsTestStarted(true);
    setAnswerStatus(null);
  };

  const handleAnswer = () => {
    const currentQuestion = test.questions[currentQuestionIndex];
    const correct = selectedAnswer === currentQuestion.correct_answer;
    setAnswerStatus(correct ? 'correct' : 'incorrect');
    setIsAnswered(true);
  };

  const nextQuestion = () => {
    setAnswerStatus(null);
    setIsAnswered(false);
    setSelectedAnswer('');
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  if (isLoading) {
    return (
      <Box textAlign="center" sx={{ marginTop: 5 }}>
        <CircularProgress color="secondary" />
      </Box>
    );
  }

  if (!test) {
    return (
      <Box textAlign="center" sx={{ marginTop: 5 }}>
        <Typography variant="h6" color="error">
          Test topilmadi.
        </Typography>
      </Box>
    );
  }

  if (currentQuestionIndex >= test.questions.length) {
    return (
      <Box textAlign="center" sx={{ marginTop: 5 }}>
        <Typography variant="h6" color="primary.main">
          Test tugadi. Barcha savollarga javob berdingiz!
        </Typography>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => navigate('/home')}
          sx={{ mt: 2 }}
        >
          Bosh sahifaga qaytish
        </Button>
      </Box>
    );
  }

  const currentQuestion = test.questions[currentQuestionIndex];

  return (
    <Box sx={{ padding: 3 }}>
      {!isTestStarted ? (
        <Box textAlign="center">
          <Typography variant="h4" gutterBottom color="primary.dark">
            Testni boshlash
          </Typography>
          <Button variant="contained" color="secondary" onClick={startTest}>
            Boshlash
          </Button>
        </Box>
      ) : (
        <>
          <Typography variant="h5" gutterBottom color="secondary.dark">
            Savol {currentQuestionIndex + 1}
          </Typography>

          <Typography variant="h6" color="text.primary" gutterBottom>
            {currentQuestion.question}
          </Typography>

          <FormControl component="fieldset" sx={{ marginTop: 3 }}>
            <FormLabel component="legend" sx={{ color: 'primary.main' }}>
              Javobni tanlang:
            </FormLabel>
            <RadioGroup
              value={selectedAnswer}
              onChange={(e) => setSelectedAnswer(e.target.value)}
            >
              <FormControlLabel
                value="a"
                control={<Radio color="secondary" />}
                label={currentQuestion.option_a}
              />
              <FormControlLabel
                value="b"
                control={<Radio color="secondary" />}
                label={currentQuestion.option_b}
              />
              <FormControlLabel
                value="c"
                control={<Radio color="secondary" />}
                label={currentQuestion.option_c}
              />
              <FormControlLabel
                value="d"
                control={<Radio color="secondary" />}
                label={currentQuestion.option_d}
              />
            </RadioGroup>
          </FormControl>

          <Box textAlign="center" sx={{ marginTop: 2 }}>
            <Button
              variant="contained"
              color="secondary"
              onClick={handleAnswer}
              disabled={isAnswered || !selectedAnswer}
              sx={{ px: 5 }}
            >
              Javob berish
            </Button>
          </Box>

          {isAnswered && (
            <Box textAlign="center" sx={{ marginTop: 3 }}>
              <Typography
                variant="body1"
                sx={{
                  backgroundColor:
                    answerStatus === 'correct' ? '#388e3c' : '#d32f2f',
                  color: '#fff',
                  padding: '12px',
                  borderRadius: '6px',
                  fontWeight: 'bold',
                  fontSize: '1.1rem',
                }}
              >
                {answerStatus === 'correct' ? "To'g'ri javob!" : 'Xato javob!'}
              </Typography>
              <Button
                variant="outlined"
                color={answerStatus === 'correct' ? 'success' : 'error'}
                sx={{ marginTop: 2 }}
                onClick={nextQuestion}
              >
                Keyingi savol
              </Button>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default TestDetailPage;
