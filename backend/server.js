const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const Tesseract = require('tesseract.js');
const { OpenAI } = require('openai');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Store extracted texts in memory (for demo, in real use database)
let extractedTexts = {};

// Function to extract text from PDF
async function extractTextFromPDF(buffer) {
  try {
    const data = await pdfParse(buffer);
    return data.text;
  } catch (error) {
    throw new Error('PDF text extraction failed');
  }
}

// Function to extract text from image using OCR
async function extractTextFromImage(buffer) {
  try {
    const { data } = await Tesseract.recognize(buffer, 'eng', { logger: m => console.log(m) });
    return data.text;
  } catch (error) {
    throw new Error('OCR failed');
  }
}

// API endpoint for file upload and text extraction
app.post('/api/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const file = req.file;
  let text = '';

  try {
    if (file.mimetype === 'application/pdf') {
      text = await extractTextFromPDF(file.buffer);
    } else if (file.mimetype.startsWith('image/')) {
      text = await extractTextFromImage(file.buffer);
    } else if (file.mimetype === 'text/plain') {
      text = file.buffer.toString('utf8');
    } else {
      return res.status(400).json({ error: 'Unsupported file type' });
    }

    const fileId = Date.now().toString();
    extractedTexts[fileId] = text;

    res.json({ fileId, text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoint for summarization
app.post('/api/summarize', async (req, res) => {
  const { text, language = 'english' } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  try {
    const prompt = `Summarize the following text in ${language}:\n\n${text}`;
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant that summarizes text." },
        { role: "user", content: prompt }
      ],
      max_tokens: 500,
    });

    const summary = completion.choices[0].message.content;
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoint for quiz generation
app.post('/api/generate-quiz', async (req, res) => {
  const { text, language = 'english' } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  try {
    const prompt = `Generate a multiple-choice quiz based on the following text in ${language}. Provide 5 questions. Each question should have 4 options and one correct answer. Format the response as JSON: { "questions": [ { "question": "Question text", "options": ["A", "B", "C", "D"], "answer": "A" } ] }.\n\nText: ${text}`;
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant that generates quizzes." },
        { role: "user", content: prompt }
      ],
      max_tokens: 1000,
    });

    const quizText = completion.choices[0].message.content;
    // Try to parse the JSON from the response
    let quiz;
    try {
      quiz = JSON.parse(quizText);
    } catch (parseError) {
      // If parsing fails, return the text as is
      quiz = { questions: [] };
    }
    res.json({ quiz });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoint for Q&A
app.post('/api/ask', async (req, res) => {
  const { question, text, language = 'english' } = req.body;

  if (!question || !text) {
    return res.status(400).json({ error: 'Question and text are required' });
  }

  try {
    const prompt = `Based on the following text, answer the question in ${language}. If the answer is not in the text, say so.\n\nText: ${text}\n\nQuestion: ${question}`;
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant that answers questions based on provided text." },
        { role: "user", content: prompt }
      ],
      max_tokens: 500,
    });

    const answer = completion.choices[0].message.content;
    res.json({ answer });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});