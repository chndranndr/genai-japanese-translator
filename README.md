# Japanese Audio Translator

A web application that transcribes Japanese audio and provides translations using Google's Gemini AI. The application offers real-time transcription of Japanese speech, along with romaji (phonetic) and English translations.

## Features

- Drag-and-drop interface for audio file uploads
- Japanese speech transcription
- Romaji (phonetic) transcription
- English translation
- Modern, cyberpunk-inspired UI design
- Responsive layout for mobile and desktop

## Prerequisites

- Node.js (v12 or higher)
- Google Gemini API key

## Installation

1. Clone the repository:
   ```bash
   git clone [your-repository-url]
   cd genai-japanese-translator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Google Gemini API key:
   ```env
   GOOGLE_API_KEY=your_api_key_here
   PORT=3000
   ```

## Usage

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:3000`

3. Drag and drop an audio file containing Japanese speech, or click to select a file

4. Wait for the processing to complete

5. View the transcription results:
   - Japanese text
   - Romaji (phonetic) transcription
   - English translation

## Technology Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- AI: Google Gemini AI API
- File Handling: Multer

## Project Structure

```
├── public/
│   └── index.html    # Frontend interface
├── uploads/          # Temporary storage for audio files
├── server.js         # Express server and API endpoints
├── .env              # Environment variables
└── package.json      # Project dependencies
```

## Environment Variables

- `GOOGLE_API_KEY`: Your Google Gemini API key
- `PORT`: Server port number (default: 3000)

## Development

To run the application in development mode with hot-reloading:

```bash
npm run dev
```

For production:

```bash
npm start
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.