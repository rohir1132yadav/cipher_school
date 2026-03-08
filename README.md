# CipherSQLStudio

A browser-based SQL learning platform where students can practice SQL queries against pre-configured assignments with real-time execution and intelligent hints.

## Features

- **Assignment Listing**: Browse available SQL assignments by difficulty and topic
- **Interactive SQL Editor**: Write and execute SQL queries using Monaco Editor
- **Real-time Results**: See query results instantly in a formatted table
- **Intelligent Hints**: Get AI-powered guidance without full solutions
- **Sample Data Viewer**: Explore pre-loaded table schemas and data
- **Mobile-First Design**: Responsive design that works on all devices

## Tech Stack

### Frontend
- React.js
- Monaco Editor for SQL editing
- Vanilla SCSS with mobile-first responsive design
- Axios for API calls

### Backend
- Node.js with Express.js
- PostgreSQL for sandbox database
- MongoDB for user data persistence
- OpenAI/Gemini API for LLM hints

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database
- MongoDB database (Atlas recommended)
- LLM API key (OpenAI or Gemini)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ciphersqlstudio
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Database Setup**
   - Install PostgreSQL and create a database named `ciphersqlstudio`
   - Run the database setup script:
     ```bash
     psql -U postgres -d ciphersqlstudio -f database-setup.sql
     ```
   - Set up MongoDB database for user data (optional for basic functionality)

4. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   Fill in your environment variables in `.env`:
   - Database credentials
   - LLM API keys (optional)
   - JWT secret (for future user authentication)

5. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start both the backend (port 5000) and frontend (port 3000).

## Project Structure

```
ciphersqlstudio/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   └── package.json
├── .env.example
├── package.json
└── README.md
```

## API Endpoints

### Assignments
- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/:id` - Get specific assignment

### Query Execution
- `POST /api/execute` - Execute SQL query

### Hints
- `POST /api/hints` - Get AI hint for assignment

## Development

### Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build the frontend for production
- `npm start` - Start the production server

### Code Style

- Use BEM methodology for CSS classes
- Follow React best practices
- Use meaningful component and variable names
- Add comments for complex logic

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details