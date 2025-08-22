import React from 'react';

const Roadmap = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Learning Roadmap</h2>
      <p>This section will provide personalized learning roadmaps based on your goals.</p>
      <div className="mt-4">
        <h3 className="text-lg font-semibold">Example Roadmap for Science:</h3>
        <ul className="list-disc list-inside">
          <li>Week 1: Introduction to Physics</li>
          <li>Week 2: Mechanics</li>
          <li>Week 3: Thermodynamics</li>
          <li>Week 4: Electromagnetism</li>
        </ul>
      </div>
    </div>
  );
};

export default Roadmap;