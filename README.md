# AI Tattoo Design Generator

An intelligent tattoo design generator that uses OpenAI's DALL-E API to create custom tattoo designs in various styles. Simply describe your vision, select a style and size, and let AI bring your tattoo concept to life.

## Features

- 🎨 **Multiple Tattoo Styles:**
  - **Blackwork** - Bold, high contrast black ink designs
  - **Neo-Traditional** - Bold lines with refined details
  - **Japanese (Irezumi)** - Traditional Japanese tattoo art
  - **Minimalist** - Fine line, delicate designs
  - **Illustrative** - Artistic, detailed compositions

- 📏 **Size-Optimized Designs:**
  - Small (2-3 inches) - Minimal detail for clarity
  - Medium (4-6 inches) - Balanced detail
  - Large (7+ inches) - Intricate, detailed work

- ⚡ **AI-Powered Generation** - Leverages OpenAI's DALL-E 2 for high-quality tattoo designs
- 💾 **Download Designs** - Save generated designs directly to your device
- 🎯 **Professional Quality** - Prompts engineered with tattoo fundamentals in mind

## Tech Stack

### Frontend
- React 18
- Axios for API calls
- CSS3 for modern styling

### Backend
- Node.js + Express
- OpenAI API (DALL-E 2)
- CORS enabled for cross-origin requests

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/tattoogen.git
cd tattoogen
```

### 2. Install frontend dependencies
```bash
npm install
```

### 3. Install backend dependencies
```bash
cd src/backend
npm install
```

### 4. Configure environment variables
Create a `.env` file in the `src/backend/` directory:
```
OPENAI_API_KEY=your_openai_api_key_here
```

**⚠️ IMPORTANT:** Never commit your `.env` file to version control!

## Running the Application

You need to run both the frontend and backend servers:

### Terminal 1: Start the backend server
```bash
cd src/backend
npm start
```
Backend runs on `http://localhost:8080`

### Terminal 2: Start the React frontend
```bash
npm start
```
Frontend runs on `http://localhost:3000`

The React app is configured to proxy API requests to the backend server.

## Usage

1. **Describe your design** - Enter a description of the tattoo you want (e.g., "A Japanese dragon with cherry blossoms")
2. **Select a style** - Choose from Blackwork, Neo-Traditional, Japanese, Minimalist, or Illustrative
3. **Choose a size** - Select Small, Medium, or Large based on your intended placement
4. **Generate** - Click "Generate Design" and wait for AI to create your tattoo
5. **Download** - Save the design to your device or generate another variation

## Project Structure

```
tattoogen/
├── public/              # Static files
├── src/
│   ├── backend/        # Express server
│   │   ├── server.js   # API endpoints and OpenAI integration
│   │   ├── package.json
│   │   └── README.md   # Backend documentation
│   ├── App.js          # Main React component
│   ├── App.css         # Styling
│   └── index.js        # React entry point
├── package.json        # Frontend dependencies
└── README.md          # This file
```

## API Endpoints

### `POST /create`
Generate a tattoo design.

**Request Body:**
```json
{
  "prompt": "description of tattoo",
  "style": "blackwork|neotraditional|japanese|minimalist|illustrative",
  "size": "small|medium|large"
}
```

**Response:** Returns the URL of the generated image.

## Built With

- [React](https://reactjs.org/) - Frontend framework
- [Express](https://expressjs.com/) - Backend framework
- [OpenAI API](https://platform.openai.com/) - AI image generation
- [Create React App](https://github.com/facebook/create-react-app) - Project bootstrapping

## Important Notes

- 🔐 Keep your OpenAI API key secure and never commit it to version control
- 💰 OpenAI API calls cost money - monitor your usage on the OpenAI dashboard
- 🎨 Generated designs are AI interpretations and should be refined with a professional tattoo artist
- ⚠️ Not all generated designs will be suitable for actual tattoos - consult with an artist

## Future Enhancements

- Multiple image generation for more options
- User accounts and design gallery
- Style mixing and custom style training
- Tattoo placement visualization
- Artist recommendations based on style

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Inspired by professional tattoo artists and traditional tattoo styles
- Powered by OpenAI's DALL-E technology
