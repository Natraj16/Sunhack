import React, { useState } from 'react';
import axios from 'axios';

const Dashboard = ({ fileId, text, summary, quiz }) => {
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [currentSummary, setCurrentSummary] = useState(summary);
  const [currentQuiz, setCurrentQuiz] = useState(quiz);
  const [language, setLanguage] = useState('english');

  const handleSummarize = async () => {
    if (!text) {
      alert('No text available');
      return;
    }
    setIsSummarizing(true);
    try {
      const response = await axios.post('http://localhost:5000/api/summarize', { text, language });
      setCurrentSummary(response.data.summary);
      setIsSummarizing(false);
    } catch (error) {
      console.error('Error summarizing:', error);
      alert('Summarization failed');
      setIsSummarizing(false);
    }
  };

  const handleGenerateQuiz = async () => {
    if (!text) {
      alert('No text available');
      return;
    }
    setIsGeneratingQuiz(true);
    try {
      const response = await axios.post('http://localhost:5000/api/generate-quiz', { text, language });
      setCurrentQuiz(response.data.quiz);
      setIsGeneratingQuiz(false);
    } catch (error) {
      console.error('Error generating quiz:', error);
      alert('Quiz generation failed');
      setIsGeneratingQuiz(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="mb-4">
        <label className="block text-gray-700">Language for AI:</label>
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded">
          <h3 className="text-lg font-semibold mb-2">Summary</h3>
          <button
            onClick={handleSummarize}
            disabled={isSummarizing}
            className="bg-green-500 text-white px-3 py-1 rounded mb-2 disabled:bg-gray-400"
          >
            {isSummarizing ? 'Summarizing...' : 'Generate Summary'}
          </button>
          <p className="whitespace-pre-wrap">{currentSummary || 'No summary yet.'}</p>
        </div>
        <div className="p-4 border rounded">
          <h3 className="text-lg font-semibold mb-2">Quiz</h3>
          <button
            onClick={handleGenerateQuiz}
            disabled={isGeneratingQuiz}
            className="bg-purple-500 text-white px-3 py-1 rounded mb-2 disabled:bg-gray-400"
          >
            {isGeneratingQuiz ? 'Generating...' : 'Generate Quiz'}
          </button>
          {currentQuiz && currentQuiz.questions && currentQuiz.questions.length > 0 ? (
            <div>
              <p>Quiz generated with {currentQuiz.questions.length} questions.</p>
              <button
                onClick={() => window.location.href = '/quiz'}
                className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
              >
                Take Quiz
              </button>
            </div>
          ) : (
            <p>No quiz yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;