# GitProfile AI 🚀

<p align="center">
  <img src="https://github.githubassets.com/assets/GitHub-Mark-ea2971cee799.png" alt="GitHub Logo" width="120">
</p>

<h3 align="center">Turn any resume into beautiful, interactive GitHub profile insights.</h3>

<p align="center">
  GitProfile AI leverages the power of the Gemini API to automatically extract GitHub profiles from PDF resumes, analyze repositories, and visualize a developer's journey with a stunning, interactive dashboard.
</p>

---

## ✨ Key Features

- **📄 AI Resume Parsing**: Upload a PDF resume or paste raw text to automatically detect and extract the user's GitHub profile URL.
- **👤 Direct Profile Search**: Analyze any public GitHub profile simply by entering their username.
- **📊 Comprehensive Dashboard**: View a detailed breakdown of a user's profile, including stats (followers, following, repos), bio, and company info.
- **📌 Pinned Repositories**: See a user's showcased projects at a glance.
- **🔍 Advanced Repo Filtering**: Easily search, sort (by stars, forks, last updated), and filter all public repositories by programming language.
- **🤖 AI-Generated Summary**: Generate a professional, narrative summary of the user's GitHub profile, perfect for resumes or LinkedIn.
- **💡 AI Insights Dashboard**: Get a deeper understanding of a developer's skills with an AI-powered dashboard featuring.
- **💬 Conversational Chatbot**: Ask questions about the analyzed profile in a natural, conversational way.
- **🎨 Sleek & Responsive UI**: A beautiful, modern interface with seamless transitions, light/dark modes, and full responsiveness for all devices.
- **🕓 Recent History**: Quickly access previously analyzed profiles.

---

## 🛠️ Built With

- **Frontend**: [React](https://reactjs.org/) & [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Model**: [Google Gemini API](https://ai.google.dev/) 
- **Data Source**: [GitHub REST API](https://docs.github.com/en/rest)
- **Charting**: Custom SVG components
- **Markdown Parsing**: [Marked](https://marked.js.org/)

---

## 🚀 Getting Started

This project requires Node.js and npm (Node Package Manager) to be installed on your system.

### Prerequisites

You will need API keys for the services this application uses.

1.  **Google Gemini API Key**:
    * Go to [Google AI Studio](https://aistudio.google.com/app/apikey) to create your API key.
    * Ensure the API is enabled for your project.

2.  **GitHub Personal Access Token (Optional but Recommended)**:
    * The app can make unauthenticated requests to the GitHub API, but you will hit rate limits quickly.
    * Create a token at [GitHub Developer Settings](https://github.com/settings/tokens). No special scopes are needed for reading public repository data.

### Installation & Configuration

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/SolankiNilam/GitProfile_AI.git
    cd GitProfile_AI
    ```

2.  **Install Dependencies:**
    Install all required packages using npm:
    ```sh
    npm install
    ```

3.  **Configure Environment Variables:**
    The application expects API keys to be available as environment variables.

    * Create a file named `.env.local` in the project's root directory.
    * Add your keys in the following format:
        ```.env.local
        GEMINI_API_KEY="YOUR_GOOGLE_GEMINI_API_KEY"
        GITHUB_TOKEN="YOUR_GITHUB_PERSONAL_ACCESS_TOKEN" # Optional, but recommended
        ```

4.  **Run the Application:**
    Start the development server. This command will compile the TypeScript files and serve the app.
    ```sh
    npm run dev
    ```
    * Open your browser and navigate to `http://localhost:3000` (the address provided in your terminal).
---

## ✅ Usage

1.  **Open the App**: Navigate to the local server URL (e.g., `http://localhost:3000`).

2.  **Choose an Input Method**:
    * **Upload PDF**: Drag and drop or select a PDF resume. The AI will find the GitHub link.
    * **Paste Text**: Paste the text content of a resume.
    * **By Username**: Directly enter a GitHub username to skip the resume analysis step.

3.  **Analyze**: The app will show a loading state while it processes the resume (if applicable) and fetches data from the GitHub API.

4.  **Explore**:
    * Scroll through the profile dashboard to see user details and stats.
    * View pinned repositories and a list of all public repos.
    * Use the search, sort, and filter controls to find specific repositories.
    * Click **"Generate AI Summary"** to get a professional bio.
    * Click **"Show AI Insights"** to open the detailed analytics dashboard.
    * Use the floating chat button to ask the AI assistant questions about the loaded profile.

5.  **Analyze Another**: Click the "Analyze Another" button at the bottom to return to the input screen.

---
## 📂 File Structure

```
/
├── components/         # Reusable React components
│   ├── AnimatedBackground.tsx
│   ├── Chatbot.tsx
│   ├── Charts.tsx
│   ├── ErrorMessage.tsx
│   ├── History.tsx
│   ├── icons.tsx
│   └── ...and more
├── services/           # API interaction logic
│   ├── geminiService.ts    # Handles all calls to the Gemini API
│   ├── githubService.ts    # Handles all calls to the GitHub API
│   ├── historyService.ts   # Manages local storage for recent profiles
│   └── chatHistoryService.ts # Manages session storage for chat history
├── utils/              # Utility functions
│   └── fileUtils.ts      # File handling (e.g., base64 conversion)
├── App.tsx             # Main application component and state management
├── index.html          # Entry point of the application
├── index.tsx           # React root renderer
├── metadata.json       # Application metadata
├── types.ts            # TypeScript type definitions
└── README.md           # This file
```
