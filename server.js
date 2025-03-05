require('dotenv').config();
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const port = process.env.PORT || 3000;

// Configure multer for handling file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname))
  }
});

const upload = multer({ storage: storage });

// Enable CORS
app.use(cors());

// Serve static files from public directory
app.use(express.static('public'));

// Initialize Google Generative AI
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

// Helper function to read file as bytes
async function readFileAsBytes(filePath) {
  return await fs.promises.readFile(filePath);
}

// File upload and translation endpoint
app.post('/translate', upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file uploaded' });
    }

    // Read the audio file as bytes
    const audioBytes = await readFileAsBytes(req.file.path);

    // Get the Gemini Pro Vision model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Create prompt parts with the audio data
    const prompt = "Please transcribe this audio to Japanese text, then provide its romaji and English translation. write japanese, romaji and translation line by line";

    // Generate content from the model
    const result = await model.generateContent([prompt, {
      inlineData: {
        mimeType: req.file.mimetype,
        data: audioBytes.toString('base64')
      }
    }]);

    // Wait for the response
    const response = await result.response;
    console.log('Full Gemini API Response:', JSON.stringify(response, null, 2));
    const text = response.text();
    console.log('Extracted Text:', text);

    // Clean up and process the response text
    const cleanText = text
      .replace(/\*\*/g, '') // Remove bold markdown
      .replace(/\*/g, '')   // Remove italic markdown
      .replace(/^\d+\.\s*/gm, '') // Remove numbered lists
      .replace(/Japanese:\s*/g, '')
      .replace(/Romaji:\s*/g, '')
      .replace(/English:\s*/g, '')
      .replace(/\|/g, '') // Remove vertical bars
      .replace(/^[-|\s]*$/gm, '') // Remove table header and separator lines
      // .replace(/([.。!?！？]\s*)/g, '$1\n') // Add line breaks after punctuation
      // .replace(/\n{3,}/g, '\n\n') // Replace multiple consecutive newlines with double newlines
      .trim();

    // Delete the uploaded file
    await fs.promises.unlink(req.file.path);

    res.json({
      text: cleanText
    });
  } catch (error) {
    console.error('Error:', error);
    // Clean up the file in case of error
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});