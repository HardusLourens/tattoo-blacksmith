# Backend Server Setup

This is the Express.js backend server for the Tattoo Generator application, which uses OpenAI's DALL-E API to generate tattoo designs.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in this directory (`src/backend/`) with your OpenAI API key:
   ```
   OPENAI_API_KEY=your_actual_openai_api_key_here
   ```

   **⚠️ IMPORTANT:** Never commit your `.env` file to version control. It contains sensitive API keys.

   To get an OpenAI API key:
   - Go to https://platform.openai.com/api-keys
   - Sign up or log in
   - Create a new API key
   - Copy the key to your `.env` file

## Running the Server

Start the server:
```bash
npm start
```

The server will run on `http://localhost:8080`

## API Endpoints

### POST /create

Generate a tattoo design based on the provided parameters.

**Request Body:**
```json
{
  "prompt": "description of the tattoo",
  "style": "blackwork|neotraditional|japanese|minimalist|illustrative",
  "size": "small|medium|large"
}
```

**Response:**
Returns the URL of the generated image.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

## Dependencies

- `express` - Web server framework
- `body-parser` - Parse incoming request bodies
- `cors` - Enable CORS for frontend communication
- `dotenv` - Load environment variables from .env file
- `openai` - OpenAI API client library

