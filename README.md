# 🤖 AI Resume Analyzer

An AI-powered Resume Analyzer built with **Next.js** that helps job seekers improve their resumes, evaluate ATS compatibility, and match their skills with job descriptions.

## 🚀 Features

- 📄 Resume Upload and Analysis
- 🤖 AI-Powered Resume Analysis
- 📊 ATS Score Evaluation
- 🎯 Job Description Matching
- 💡 Resume Improvement Suggestions
- 🔍 Skills and Keyword Analysis
- 🔐 User Authentication

## 🛠️ Tech Stack

- **Frontend:** Next.js, React.js, TypeScript
- **Backend:** Next.js API Routes
- **Database:** MongoDB
- **AI Integration:** Google Gemini API
- **Authentication:** JWT
- **Styling:** Tailwind CSS

## 📁 Project Structure

```text
AI-Resume-Analyzer/
├── app/
├── components/
├── lib/
├── models/
├── public/
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project

```bash
cd AI-Resume-Analyzer
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory.

Add your required environment variables:

```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_jwt_secret
```

Use the actual variable names required by your project.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔒 Security

- Environment variables are excluded from Git.
- API keys and database credentials should never be committed to GitHub.

## 👨‍💻 Author

**Sonu Pandit**

- GitHub: [sonu22957](https://github.com/sonu22957)
- Portfolio: [My Portfolio](https://sonu-pandit-portfolio.vercel.app)

## 📄 License

This project is intended for educational and portfolio purposes.