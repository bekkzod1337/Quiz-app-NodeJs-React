import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Paper,
  Grid,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useParams, useNavigate } from "react-router-dom";
import Background from "./Background";

const primaryColor = '#aqua';       // Ko‘k asosiy rang
const secondaryColor = 'aqua';     // Quyuqroq ko‘k (fon yoki button hover)
const feedbackCorrect = '#388e3c';    // To‘g‘ri - yashil
const feedbackWrong = '#d32f2f';      // Noto‘g‘ri - qizil

const TestDetailPage = () => {
  const { categoryId, testId } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [result, setResult] = useState(false);

  useEffect(() => {
    const fetchTest = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/tests/category/${categoryId}/tests/${testId}`
        );
        if (!response.ok) {
          throw new Error("Test topilmadi");
        }
        const data = await response.json();
        setTest(data);
        setIsLoading(false);
      } catch (err) {
        setIsLoading(false);
        setError(err.message);
      }
    };

    const fetchTotalQuestions = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/tests/category/${categoryId}/tests`
        );
        if (!response.ok) {
          throw new Error("Savollar sonini olishda xatolik");
        }
        const data = await response.json();
        setTotalQuestions(data.length);
      } catch (err) {
        setError("Savollarni olishda xatolik");
      }
    };

    fetchTest();
    fetchTotalQuestions();
  }, [categoryId, testId]);

  const handleAnswerChange = (event) => {
    setSelectedAnswer(event.target.value);
    setFeedback(null);
    setIsAnswerSubmitted(false);
  };

  const handleSubmit = () => {
    if (selectedAnswer === test.correct_answer) {
      setFeedback("To'g'ri!");
      setCorrectAnswers(correctAnswers + 1);
    } else {
      setFeedback("Noto'g'ri. Qayta urining.");
    }
    setIsAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer("");
      setFeedback(null);
      setIsAnswerSubmitted(false);
      const nextTestId = parseInt(testId, 10) + 1;
      navigate(`/tests/category/${categoryId}/tests/${nextTestId}`);
    } else {
      setResult(true);
    }
  };

  const handleBack = () => {
    navigate("/");
  };

  if (result) {
    return (
      <Box sx={{ padding: 5 }}>
        <Background />
        <IconButton
          edge="start"
          aria-label="back"
          onClick={handleBack}
          sx={{ position: "absolute", top: 16, left: 16, color: primaryColor }}
        >
          <ArrowBackIcon />
        </IconButton>

        <Paper
          sx={{
            padding: 5,
            boxShadow: 3,
            borderRadius: 2,
            width: "60%",
            margin: "auto",
            background: 'none', // Och ko‘k fon
            border: '1px solid aqua',
            color: secondaryColor,
          }}
        >
          <Typography variant="h4" sx={{ marginBottom: 5, textAlign: "center" }}>
            Test Yakunlandi!
          </Typography>
          <Typography variant="h6" sx={{ marginBottom: 3, textAlign: "center" }}>
            To'g'ri javoblar: {correctAnswers} ta
          </Typography>
          <Box sx={{ marginTop: 3, textAlign: "center" }}>
            <Button
              variant="contained"
              sx={{
                paddingX: 4,
                backgroundColor: primaryColor,
                "&:hover": { backgroundColor: secondaryColor },
                color: 'black',
                fontWeight: 'bold',
              }}
              onClick={handleBack}
            >
              Bosh sahifaga qaytish
            </Button>
          </Box>
        </Paper>
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box textAlign="center" sx={{ marginTop: 5 }}>
        <CircularProgress sx={{ color: primaryColor }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ padding: 2 }}>
        <Background />
        <IconButton
          edge="start"
          aria-label="back"
          onClick={handleBack}
          sx={{ position: "relative", top: 16, left: 16, color: primaryColor }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Paper
          sx={{
            padding: 3,
            boxShadow: 3,
            borderRadius: 2,
            width: "80%",
            margin: "auto",
            backgroundColor: '#ffcdd2', // Yengil qizil fon
            color: feedbackWrong,
          }}
        >
          <Typography variant="h6" sx={{ marginBottom: 3, textAlign: "center" }}>
            {error}
          </Typography>
        </Paper>
      </Box>
    );
  }

  if (!test) {
    return (
      <Box sx={{ padding: 2 }}>
        <Background />
        <Paper
          sx={{
            padding: 3,
            boxShadow: 3,
            borderRadius: 2,
            width: "80%",
            margin: "auto",
            backgroundColor: '#e3f2fd', // Och ko‘k fon
            color: secondaryColor,
          }}
        >
          <Typography variant="h6" sx={{ marginBottom: 3, textAlign: "center" }}>
            Test topilmadi
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: 5 }}>
      <Background />
      <IconButton
        edge="start"
        aria-label="back"
        onClick={handleBack}
        sx={{ position: "absolute", top: 16, left: 16, color: primaryColor }}
      >
        <ArrowBackIcon />
      </IconButton>

      <Paper
        sx={{
          padding: 5,
          boxShadow: 3,
          borderRadius: 2,
          width: "60%",
          margin: "auto",
          background: 'none', // Och ko‘k fon
          border: "1px solid aqua",
          color: secondaryColor,
        }}
      >
        <Typography
          variant="h4"
          sx={{ marginBottom: 5, textAlign: "center", fontWeight: 'bold' }}
        >
          Test Detallari
        </Typography>
        <Typography variant="h6" sx={{ marginBottom: 3, textAlign: "center" }}>
          Savol {currentQuestionIndex + 1} / {totalQuestions}
        </Typography>
        <Typography variant="h6" sx={{ marginBottom: 3 }}>
          Savol: {test.question || "N/A"}
        </Typography>

        <FormControl component="fieldset" sx={{ marginBottom: 3 }}>
          <FormLabel
            component="legend"
            sx={{ color: primaryColor, fontWeight: 'bold', marginBottom: 1 }}
          >
            Javobni tanlang
          </FormLabel>
          <RadioGroup value={selectedAnswer} onChange={handleAnswerChange}>
            <Grid container spacing={2}>
              {[
                ['1', test.option_a],
                ['2', test.option_b],
                ['3', test.option_c],
                ['4', test.option_d],
              ].map(([value, label]) => (
                <Grid item xs={6} key={value}>
                  <FormControlLabel
                    value={value}
                    control={
                      <Radio
                        sx={{
                          color: primaryColor,
                          '&.Mui-checked': { color: secondaryColor },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: secondaryColor }}>{label}</Typography>}
                    disabled={isAnswerSubmitted} // Javob yuborilgandan keyin javoblarni tanlashni o‘chiramiz
                  />
                </Grid>
              ))}
            </Grid>
          </RadioGroup>
        </FormControl>

        {feedback && (
          <Typography
            variant="body1"
            sx={{
              marginTop: 2,
              color: feedback === "To'g'ri!" ? feedbackCorrect : feedbackWrong,
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            {feedback}
          </Typography>
        )}

        <Box sx={{ marginTop: 3, textAlign: "center" }}>
          <Button
            variant="contained"
            sx={{
              paddingX: 4,
              backgroundColor: !isAnswerSubmitted ? primaryColor : 'grey',
              "&:hover": {
                backgroundColor: !isAnswerSubmitted ? secondaryColor : 'grey',
              },
              color: 'white',
              fontWeight: 'bold',
            }}
            onClick={handleSubmit}
            disabled={isAnswerSubmitted || !selectedAnswer}
          >
            Javobni yuborish
          </Button>
        </Box>

        <Box sx={{ marginTop: 3, textAlign: "center" }}>
          <Button
            variant="contained"
            sx={{
              paddingX: 4,
              backgroundColor: isAnswerSubmitted ? secondaryColor : 'grey',
              "&:hover": {
                backgroundColor: isAnswerSubmitted ? primaryColor : 'grey',
              },
              color: 'white',
              fontWeight: 'bold',
            }}
            onClick={handleNextQuestion}
            disabled={!isAnswerSubmitted}
          >
            Keyingi savol
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default TestDetailPage;
