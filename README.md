# AI Resume Analyzer

A modern, AI-powered resume analysis tool that helps job seekers optimize their resumes for ATS (Applicant Tracking Systems) and improve their chances of landing interviews.

![Next.js](https://img.shields.io/badge/Next.js-16.2-black)
![React](https://img.shields.io/badge/React-19.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)

## Features

- **🤖 AI-Powered Analysis** - Uses OpenAI GPT-4 for comprehensive resume analysis
- **📊 ATS Compatibility Check** - 15+ checkpoints to ensure your resume passes ATS systems
- **🎯 Keyword Optimization** - Identifies missing keywords and suggests improvements
- **✍️ Grammar & Formatting** - Detects grammar issues and formatting problems
- **💡 Smart Suggestions** - Provides actionable feedback to improve each section
- **🔄 Resume Rewrite** - AI-generated optimized version of your resume
- **📈 Skill Gap Analysis** - Compare your skills against job requirements
- **👔 Recruiter Perspective** - Simulates recruiter feedback
- **📥 Multiple Export Formats** - PDF, JSON, Markdown, and Text
- **🌓 Dark Mode** - Beautiful dark/light theme support
- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## Tech Stack

### Frontend
- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Shadcn UI** - Beautiful, accessible components
- **Framer Motion** - Smooth animations
- **React Hook Form** - Form management

### Backend
- **Next.js API Routes**
- **OpenAI API** (GPT-4)

### File Parsing
- **pdf-parse** - PDF file parsing
- **mammoth** - DOCX file parsing

### Charts & Visualization
- **Recharts** - Data visualization

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd resume-analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   You can also copy from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Analyzing a Resume

1. Navigate to the Analyzer page by clicking "Analyze Resume" button
2. Upload your resume (PDF, DOCX, or TXT format, max 5MB)
3. Optionally paste a job description for targeted analysis
4. Click "Analyze Resume" to get instant AI feedback
5. Review the comprehensive analysis across multiple tabs
6. Export your results in your preferred format

### Analysis Features

The analyzer provides:

- **Overall Score** - Comprehensive score out of 100
- **ATS Compatibility** - File format, fonts, sections, keywords, and more
- **Keyword Analysis** - Matched, missing, and recommended keywords
- **Skills Assessment** - Hard skills and soft skills evaluation
- **Grammar Check** - Identifies grammatical errors with suggestions
- **Formatting Issues** - Highlights formatting problems
- **Achievement Analysis** - Evaluates quantification of achievements
- **Action Verb Suggestions** - Recommends strong action verbs
- **Section Reviews** - Detailed feedback on each resume section
- **Recruiter Impression** - How recruiters would perceive your resume
- **Interview Readiness Score** - Your preparedness for interviews

## Project Structure

```
resume-analyzer/
├── app/
│   ├── api/
│   │   ├── upload/          # Resume upload endpoint
│   │   ├── analyze/         # Analysis endpoint
│   │   └── rewrite/         # Resume rewrite endpoint
│   ├── analyzer/            # Analyzer page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout with theme provider
│   └── page.tsx             # Landing page
├── components/
│   ├── ui/                  # Shadcn UI components
│   ├── landing/             # Landing page components
│   ├── analyzer/            # Analyzer page components
│   ├── theme-provider.tsx   # Theme context provider
│   └── theme-toggle.tsx     # Dark mode toggle
├── lib/
│   ├── ai/
│   │   ├── openai.ts        # OpenAI integration
│   │   └── prompts.ts       # AI prompt templates
│   ├── parsers/
│   │   └── resume-parser.ts # Resume file parsing
│   └── utils.ts             # Utility functions
├── types/
│   └── index.ts             # TypeScript type definitions
├── public/                  # Static assets
└── .env.example            # Environment variables template
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |
| `NEXT_PUBLIC_APP_NAME` | Application name | No |
| `NEXT_PUBLIC_MAX_FILE_SIZE` | Max upload size in bytes | No |

## API Endpoints

### POST `/api/upload`
Upload and parse a resume file.

**Request:**
- Content-Type: `multipart/form-data`
- Body: `file` (File)

**Response:**
```json
{
  "success": true,
  "data": {
    "text": "Resume text content",
    "extracted": { /* Structured data */ },
    "metadata": { /* File info */ }
  }
}
```

### POST `/api/analyze`
Analyze a resume with AI.

**Request:**
```json
{
  "resumeText": "Resume content",
  "jobDescription": "Optional job description",
  "analysisType": "full" | "ats" | "comparison" | "recruiter"
}
```

**Response:**
```json
{
  "success": true,
  "data": { /* Analysis results */ }
}
```

### POST `/api/rewrite`
Get an AI-optimized version of the resume.

**Request:**
```json
{
  "resumeText": "Resume content",
  "jobDescription": "Optional job description"
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add your `OPENAI_API_KEY` in Environment Variables
4. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify
- Self-hosted with Docker

## Development

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Shadcn UI](https://ui.shadcn.com/)
- AI powered by [OpenAI](https://openai.com/)
- Icons from [Lucide](https://lucide.dev/)

---

Made with ❤️ for job seekers everywhere
