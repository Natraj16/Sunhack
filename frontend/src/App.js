import React, { useState } from 'react';
import Upload from './components/Upload';
import Dashboard from './components/Dashboard';
import Quiz from './components/Quiz';
import QA from './components/QA';
import Roadmap from './components/Roadmap';

function App() {
  const [currentPage, setCurrentPage] = useState('upload');
  const [fileId, setFileId] = useState(null);
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [quiz, setQuiz] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">StudyScale</h1>
          <div className="space-x-4">
            <button onClick={() => setCurrentPage('upload')} className="hover:underline">Upload</button>
            <button onClick={() => setCurrentPage('dashboard')} className="hover:underline">Dashboard</button>
            <button onClick={() => setCurrentPage('quiz')} className="hover:underline">Quiz</button>
            <button onClick={() => setCurrentPage('qa')} className="hover:underline">Q&A</button>
            <button onClick={() => setCurrentPage('roadmap')} className="hover:underline">Roadmap</button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto p-4">
        {currentPage === 'upload' && <Upload setFileId={setFileId} setText={setText} setCurrentPage={setCurrentPage} />}
        {currentPage === 'dashboard' && <Dashboard fileId={fileId} text={text} summary={summary} quiz={quiz} />}
        {currentPage === 'quiz' && <Quiz quiz={quiz} setQuiz={setQuiz} text={text} />}
        {currentPage === 'qa' && <QA text={text} />}
        {currentPage === 'roadmap' && <Roadmap />}
      </div>
    </div>
  );
}

export default App;