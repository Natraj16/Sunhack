import React, { useState } from 'react';
import axios from 'axios';

const QA = ({ text }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState('english');

  const handleAsk = async () => {
    if (!question || !text) {
      alert('Please enter a question and ensure text is available');
      return;
    }
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/ask', { question, text, language });
      setAnswer(response.data.answer);
      setIsLoading(false);
    } catch (error) {
      console.error('Error asking question:', error);
      alert('Failed to get answer');
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Q&A</h2>
      <div className="mb-4">
        <label className="block text-gray-700">Language for Q&A:</label>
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
      <div className="mb-4">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about the material"
          className="border p-2 w-full h-24"
        />
      </div>
      <button
        onClick={handleAsk}
        disabled={isLoading}
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        {isLoading ? 'Thinking...' : 'Ask'}
      </button>
      {answer && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Answer:</h3>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

export default QA;