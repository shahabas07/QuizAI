import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { aiQuestionService, Question } from '../services/aiQuestionService';
import { LoadingScreen } from '../components/LoadingScreen';
import { ErrorScreen } from '../components/ErrorScreen';

export default function QuizScreen() {
  const { topic, level } = useLocalSearchParams<{ topic: string; level: string }>();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const count = 2; 
  
  useEffect(() => {
    loadQuestions();
  }, [level, topic]);
  
  const loadQuestions = async () => {
    setLoading(true);
    setError(null);

    try {
      const difficulty = level as 'beginner' | 'intermediate' | 'advanced';
      const generatedQuestions = await aiQuestionService.generateQuestions(topic || 'General Knowledge', difficulty, count);
      setQuestions(generatedQuestions);
    } catch (err) {
      if (typeof err === 'object' && err !== null && 'message' in err) {
        console.error('Quiz App Error:', (err as { message?: string }).message);
      } else {
        console.error('Quiz App Error:', err);
      }
      if (typeof err === 'object' && err !== null && 'response' in err) {
        console.error('Response:', (err as { response?: unknown }).response);
      }
      setError('Failed to generate questions from AI.');
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  const retryLoadQuestions = () => {
    loadQuestions();
  };

  const goBack = () => {
    router.back();
  };
  
  useEffect(() => {
    if (timeLeft > 0 && !showResult && !quizCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      handleTimeUp();
    }
  }, [timeLeft, showResult, quizCompleted]);

  const handleTimeUp = () => {
    Alert.alert('Time\'s up!', 'Moving to next question...', [
      { text: 'OK', onPress: handleNextQuestion }
    ]);
  };

  const handleOptionSelect = (optionIndex: number) => {
    if (showResult) return;
    setSelectedOption(optionIndex);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null) {
      Alert.alert('Please select an option', 'Choose an answer before continuing.');
      return;
    }
    
    setShowResult(true);
    
    if (selectedOption === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowResult(false);
      setTimeLeft(30);
    } else {
      setQuizCompleted(true);
      router.push({
        pathname: '/scores',
        params: {
          topic,
          level,
          score: score.toString(),
          total: questions.length.toString()
        }
      });
    }
  };

  if (loading) {
    return <LoadingScreen message="Generating AI questions..." />;
  }

  if (error && questions.length === 0) {
    return (
      <ErrorScreen 
        error={error}
        onRetry={retryLoadQuestions}
        onGoBack={goBack}
      />
    );
  }

  if (questions.length === 0) {
    return (
      <ErrorScreen 
        error="No questions available for this topic."
        onRetry={retryLoadQuestions}
        onGoBack={goBack}
      />
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {currentQuestion + 1} of {questions.length}
        </Text>
      </View>

      {/* Timer */}
      <View style={styles.timerContainer}>
        <Text style={[styles.timer, timeLeft <= 10 && styles.timerWarning]}>
          ⏱️ {timeLeft}s
        </Text>
      </View>

      {/* Question */}
      <View style={styles.questionContainer}>
        <Text style={styles.question}>{currentQ.question}</Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {currentQ.options.map((option, index) => {
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                showResult && index === currentQ.correct && styles.correctOption,
                showResult && index === selectedOption && selectedOption !== currentQ.correct && styles.wrongOption,
                !showResult && selectedOption === index && styles.selectedOption,
              ]}
              onPress={() => handleOptionSelect(index)}
              disabled={showResult}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Explanation Section */}
      {showResult && currentQ.explanation && (
        <View style={styles.explanationContainer}>
          <Text style={styles.explanationTitle}>Explanation:</Text>
          <Text style={styles.explanationText}>{currentQ.explanation}</Text>
        </View>
      )}

      {/* Action Button */}
      <View style={styles.buttonContainer}>
        {!showResult ? (
          <TouchableOpacity
            style={[styles.button, selectedOption === null && styles.buttonDisabled]}
            onPress={handleConfirmAnswer}
            disabled={selectedOption === null}
          >
            <Text style={[styles.buttonText, selectedOption === null && styles.buttonTextDisabled]}>
              Confirm Answer
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.button} onPress={handleNextQuestion}>
            <Text style={styles.buttonText}>
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'View Results'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B1B3A', 
    padding: 20,
  },
  progressContainer: {
    marginBottom: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#3A3A60', 
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#9D4EDD', 
  },
  progressText: {
    textAlign: 'center',
    marginTop: 8,
    fontSize: 14,
    color: '#D0BFFF',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  timer: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#B084FF',
  },
  timerWarning: {
    color: '#FF6B6B',
  },
  questionContainer: {
    backgroundColor: '#2E2C4D',
    padding: 24,
    borderRadius: 16,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E6E6FA',
    lineHeight: 26,
    textAlign: 'center',
  },
  optionsContainer: {
    flex: 1,
    gap: 12,
  },
  option: {
    backgroundColor: '#3C3A5E',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#5A5A85',
  },
  selectedOption: {
    borderColor: '#B084FF',
    backgroundColor: '#4D3E7B',
  },
  correctOption: {
    borderColor: '#34D399',
    backgroundColor: '#1E3A3A',
  },
  wrongOption: {
    borderColor: '#FF6B6B',
    backgroundColor: '#3A1E1E',
  },
  optionText: {
    fontSize: 16,
    color: '#F8F8FF',
    textAlign: 'center',
  },
  explanationContainer: {
    backgroundColor: '#2E2C4D',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#44446B',
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D0BFFF',
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 14,
    color: '#B0B0D0',
    lineHeight: 20,
  },
  buttonContainer: {
    marginTop: 20,
  },
  button: {
    backgroundColor: '#9D4EDD',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
  },
  buttonDisabled: {
    backgroundColor: '#5A5A85',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  buttonTextDisabled: {
    color: '#ccc',
  },
});

