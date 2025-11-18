# Statistical Analysis Web Application

## Overview

This is a web-based statistical analysis tool developed as a final project for the Statistics and Probability course at Universidad de La Guajira. The application provides comprehensive descriptive statistics analysis for both quantitative and qualitative data, featuring interactive visualizations (histograms, pie charts, box plots) and AI-powered contextual analysis using OpenAI's GPT-4o. Users can input data manually or load demo datasets, and the system calculates key statistical measures including mean, median, mode, range, variance, and standard deviation.

## Recent Changes (November 18, 2025)

### UI/UX Improvements (Latest - November 18, 2025)
- **Chatbot Size Optimization**: Reduced AI chat window from 400x550px to 320x450px for better screen space usage
- **Animated Wave Backgrounds**: Added visible animated wave patterns to input panel using CSS linear gradients
  - Two-layer wave animation with 8s and 12s cycles
  - Subtle pink and green tones matching the color scheme
  - Proper z-index layering to keep content interactive
- **Smarter AI Context Generation**: Enhanced context generation to analyze data characteristics
  - Automatically detects numeric range (min/max values)
  - Identifies integer vs decimal data types
  - Generates context based on actual data patterns (e.g., 0-100 → grades, thousands → sales)
  - Falls back gracefully for qualitative data

### Replit Environment Setup
- **GitHub Import Successfully Configured**: Complete setup for Replit environment
- **Python Environment**: Installed Python 3.11 runtime
- **Dependencies Installed**: Flask 3.1.2, Flask-CORS 6.0.1, OpenAI 2.8.1
- **Workflow Configured**: "Flask Server" workflow running on port 5000 with webview output
- **Environment Variables**: OPENAI_API_KEY configured in Replit Secrets
- **Deployment Ready**: Autoscale deployment configured for production
- **Project Structure**: Created requirements.txt and .gitignore for proper dependency management
- **Status**: Fully functional and ready for use

### Previous Changes
- Added animated transparent SVG background figures in the main menu for visual enhancement
- Improved data analysis confirmation dialogs with emoji-free, cleaner design
- Removed all emojis from user manual while maintaining clear structure
- Implemented context input field for data analysis with AI-powered context generation
- Added floating chatbot assistant button in bottom-right corner for help and queries
- Integrated AI features: automatic context generation, statistical analysis interpretation, and conversational chat
- Migrated all AI functionality to secure Flask backend to protect API keys
- Backend now handles all OpenAI API calls server-side through dedicated endpoints
- Frontend refactored to consume backend API endpoints instead of direct OpenAI calls

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**: Pure HTML5, CSS3, and vanilla JavaScript with no frontend framework dependencies. The application uses a multi-view SPA (Single Page Application) pattern with client-side routing between three main views: input, results, and visualizations.

**Design System**: Custom CSS design system with CSS variables for consistent theming. Uses Google Fonts (Lora for titles, Poppins for body text, Major Mono Display for headers) and a carefully curated color palette centered around warm tones (#BC8389 header, #EFEBCE background, #D9A590 accents).

**UI Components**:
- **Navigation**: View-based navigation system with active state management
- **Data Input**: Supports both manual data entry and demo data loading with textarea-based input
- **Context Integration**: Optional AI context field for generating contextual analysis with "Generate with AI" button
- **Floating Chat**: Always-visible chat bubble in bottom-right corner for AI assistant access
- **Animations**: Sophisticated CSS animations including:
  - Animated transparent background figures (SVG shapes) in main menu
  - Floating dots, wave gradients, ripple effects on buttons
  - Smooth transitions throughout the interface
  - Chat bubble pulse animation and hover effects

**Charting Solution**: Chart.js library for rendering statistical visualizations:
- Histogram with custom color scheme (#D9A590 bars on #F5E6D3 background)
- Pie chart with modern design (centered layout, hover effects, thick borders)
- Horizontal box plot (#476645 dark green theme, 300px height for proper display)

### Backend Architecture

**Server Framework**: Flask (Python) serving as both a static file server and API endpoint provider. The server binds to `0.0.0.0:5000` to work with Replit's proxy system.

**API Endpoints** (All AI calls handled server-side for security):
- `GET /` - Serves the main index.html
- `GET /<path>` - Static file serving for assets
- `POST /api/generate-context` - Generates realistic context descriptions for datasets using GPT-4o
- `POST /api/generate-analysis` - Creates detailed statistical analysis interpretation with context using GPT-4o
- `POST /api/chat` - Conversational AI interface for user assistance and data queries using GPT-4o

**CORS Configuration**: Enabled via Flask-CORS to allow cross-origin requests during development.

**Statistical Engine**: Pure JavaScript implementation in `statistics.js` with functions for:
- Mean, median, mode calculations
- Range, variance (both population and sample), and standard deviation
- Support for both quantitative and qualitative data types
- Proper handling of population vs. sample variance (n vs. n-1 divisor)

**State Management**: Global `ultimoAnalisis` object stores the current analysis results including raw data, calculated statistics, data type, and population/sample flag. Additional `analysisContext` variable maintains AI-generated context for chat continuity.

### Data Storage Solutions

**No Persistent Storage**: This is a client-side application with no database. All data is stored in memory during the session:
- User input data stored in DOM elements and JavaScript variables
- Analysis results stored in global JavaScript objects
- Chat history maintained in-memory array (`chatHistory`)
- No server-side session management or data persistence

**Data Flow**: User input → JavaScript parsing → Statistical calculations → Results rendering → Optional AI enhancement → Chart generation

### Authentication and Authorization

**No Authentication**: The application is completely public with no user authentication, authorization, or access control mechanisms. It's designed as a single-user educational tool running in a Replit environment.

### External Dependencies

**OpenAI Integration** (Server-Side Only - Secure):
- **Library**: `openai` Python package (v2.8.1)
- **API Key**: Securely stored in environment variable `OPENAI_API_KEY`, never exposed to frontend
- **Model**: GPT-4o (`gpt-4o`) for all AI features
- **Security**: All API calls execute server-side through Flask endpoints; frontend never receives API key
- **Usage**: 
  - Generates realistic context descriptions for statistical datasets (max 150 tokens, temperature 0.7)
  - Creates detailed statistical analysis interpretations based on calculated metrics (max 300 tokens)
  - Provides conversational AI chatbot for help and data queries (max 500 tokens, maintains last 10 message history)
  - Chat includes system prompt for statistical assistance and can access current analysis context

**Chart.js**: Client-side charting library loaded via CDN for creating interactive visualizations. Custom configuration with horizontal box plots, centered pie charts, and custom color schemes.

**Font Awesome**: Icon library (v6.4.0) loaded via CDN for UI iconography throughout the application.

**Google Fonts**: Typography system using three font families (Lora, Poppins, Major Mono Display) loaded from Google Fonts CDN.

**SweetAlert2**: Modal/alert library for user notifications and the user manual display, providing elegant styled popups.

**Flask & Flask-CORS**: Python web framework dependencies (Flask 3.1.2, Flask-CORS 6.0.1) for serving the application, handling CORS, and providing secure AI API endpoints.

**Replit Environment**: 
- Python 3.11 runtime
- Web Server workflow on port 5000 with webview output
- Environment variables for API keys