import React, { useState } from 'react';
import axios from 'axios';

const Upload = ({ setFileId, setText, setCurrentPage }) => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [extractedText, setExtractedText] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert('Please select a file');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setFileId(response.data.fileId);
      setText(response.data.text);
      setExtractedText(response.data.text);
      setIsUploading(false);
      alert('File uploaded and text extracted successfully!');
      setCurrentPage('dashboard');
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Upload failed');
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Upload Study Material</h2>
      <p className="mb-4">Upload PDF, image, or text file to generate study guide.</p>
      <div className="mb-4">
        <input type="file" onChange={handleFileChange} className="border p-2 w-full" />
      </div>
      <button
        onClick={handleUpload}
        disabled={isUploading}
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        {isUploading ? 'Uploading...' : 'Upload'}
      </button>
      {extractedText && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Extracted Text:</h3>
          <p className="whitespace-pre-wrap">{extractedText}</p>
        </div>
      )}
    </div>
  );
};

export default Upload;