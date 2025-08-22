import React, { useState } from 'react';
import axios from 'axios';

const Quiz = ({ quiz, setQuiz, text }) => {
  const [currentQuiz, setCurrentQuiz] = useState(quiz);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [language, setLanguage] = useState('english');

  const handleAnswerSelect = (questionIndex, option) => {
    setAnswers({
      ...answers,
      [questionIndex]: option,
    });
  };

  const calculateScore = () => {
    if (!currentQuiz || !currentQuiz.questions) return 0;
    let correct = 0;
    currentQuiz.questions.forEach((question, index) => {
      if (answers[index] === question.answer) {
        correct++;
      }
    });
    return correct;
  };

  const handleSubmit = () => {
    const newScore = calculateScore();
    setScore(newScore);
  };

  const handleGenerateNewQuiz = async () => {
    if (!text) {
      alert('No text available');
      return;
    }
    try {
      const response = await axios.post('http://localhost:5000/api/generate-quiz', { text, language });
      setCurrentQuiz(response.data.quiz);
      setAnswers({});
      setScore(null);
    } catch (error) {
      console.error('Error generating quiz:', error);
      alert('Quiz generation failed');
    }
  };

  if (!currentQuiz || !currentQuiz.questions) {
    return (
      <div>
        <p>No quiz available. Please generate a quiz first from the dashboard.</p>
        <button onClick={handleGenerateNewQuiz} className="bg-purple-500 text-white px-4 py-2 rounded">
          Generate New Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Quiz</h2>
      <div className="mb-4">
        <label className="block text-gray-700">Language for Quiz:</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
          <option value="marathi">Marathi</option>
        </select>
      </div>
      {score === null ? (
        <div>
          {currentQuiz.questions.map((question, index) => (
            <div key={index} className="mb-4">
              <p className="font-semibold">{index + 1}. {question.question}</p>
              <div className="ml-4">
                {question.options.map((option, optIndex) => (
                  <label key={optIndex} className="block">
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      onChange={() => handleAnswerSelect(index, option)}
                      className="mr-2"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded">
            Submit Answers
          </button>
        </div>
      ) : (
        <div>
          <p className="text-xl">Your score: {score} out of {currentQuiz.questions.length}</p>
          <button onClick={handleGenerateNewQuiz} className="bg-purple-500 text-white px-4 py-2 rounded mt-4">
            Generate New Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;