# CreatorOS AI — The Ultimate AI Content Optimization Studio

A premium, production-ready SaaS-style web application designed for creators to optimize their content for maximum reach and engagement across all major social media platforms: **YouTube**, **Instagram**, **LinkedIn**, **X (Twitter)**, **TikTok**, and **Facebook**.

Developed as a state-of-the-art school project, **CreatorOS AI** replicates a real-world SaaS startup, featuring advanced analytics dashboards, an AI-powered content generator, templates, performance predictions, and a comprehensive suite of optimization tools.

---

## 🚀 Key Features

### 1. Smart Content Generator
An intuitive input interface allowing creators to specify their core ideas, target platform, content type, desired tone, target audience, and language. 

### 2. Multi-Platform Support
Custom optimization models for:
* 🎥 **YouTube** (Videos, Shorts)
* 📸 **Instagram** (Reels, Carousels, Posts)
* 💼 **LinkedIn** (Articles, Posts, Carousels)
* 🐦 **X / Twitter** (Threads, Single Tweets)
* 🎵 **TikTok** (Short Videos)
* 📘 **Facebook** (Posts, Ads)

### 3. Deep AI Analysis & Visualizations (11 Sub-Components)
When content is generated, CreatorOS AI performs a detailed multi-dimensional analysis, visualized through premium interactive sections:
* 🏷️ **AI Titles**: 20 optimized titles complete with SEO, CTR, Emotional, and Clickability scores.
* 📝 **AI Descriptions**: Structured, high-converting descriptions with readability and word counts.
* 🏷️ **Smart Tags**: 50 relevant tags categorized by search volume, relevance, and competition level.
* 💬 **Platform Hashtags**: Organically grouped hashtags optimized for reach on each specific platform.
* 🔑 **Target Keywords**: Grouped by Primary, Secondary, Long-tail, Semantic, Question, and Trending.
* 🪝 **Hook Generator**: 6 distinct hook types (Curiosity, Emotional, Story, Question, Shock, Statistic) with effectiveness bars.
* 🖼️ **Thumbnail Analyzer**: Visual structure and conceptual grading (contrast, composition, readability, curiosity).
* 📊 **SEO Radar Dashboard**: An interactive Recharts radar chart displaying key visibility metrics.
* 💡 **Actionable Suggestions**: Prioritized suggestions (High, Medium, Low) for performance optimization.
* 📈 **Performance Predictor**: Estimated Reach, Click-Through Rate (CTR), and Watch-Time prediction meters.
* 🔍 **Competitor Insights**: Publishing strategy recommendations, suggested upload times, and video length targets.

### 4. Creators Analytics Dashboard
A fully featured analytics page displaying usage statistics, platform distribution (PieChart), weekly output volume (AreaChart), monthly generation rates (BarChart), and trending keywords.

### 5. Content History & Favorites
* **History**: Seamlessly access all past generations, filter by search query, copy metadata, duplicate inputs, or delete logs.
* **Favorites**: Star your best titles, descriptions, and hashtags for quick access in a dedicated bookmark manager.

### 6. Quick-Start Templates
12+ pre-configured creator templates (e.g., Gaming Walkthrough, Business Case Study, Tech Unboxing, Educational Tutorial) to instantly prefill settings.

### 7. Modular Settings
Configure appearance (Light/Dark/System themes), set default platforms/tones/languages, adjust export formats (PDF, Markdown, TXT), and manage AI model providers (Mock, OpenAI, Claude, Gemini).

---

## 🛠️ Technology Stack

### Frontend (Client)
* **Framework**: React 18 + TypeScript + Vite
* **Styling**: Tailwind CSS v4 (Sleek dark mode, custom glassmorphism)
* **Animations**: Framer Motion / Motion for React (fluid transitions, staggered entries, active states)
* **Charts**: Recharts (Radar, Area, Bar, Pie charts with custom SVG gradients)
* **Icons**: Lucide React
* **State Management**: Zustand (persistent store syncing)
* **Export Utilities**: jsPDF (PDF export), Markdown & TXT export utilities

### Backend (Server)
* **Runtime**: Node.js + TypeScript
* **Framework**: Express.js
* **Tooling**: tsx (TypeScript execute/watch)
* **CORS & Middleware**: Cors, Express JSON, custom global error handler, validation systems
* **AI Engine**: Modular Provider Pattern (currently running on a realistic mock service, pre-configured for OpenAI, Claude, and Gemini API swap-ins)

---

## 📂 Project Structure

```text
creatoros-ai/
├── package.json              # Monorepo/Root task configurations
├── package-project.js        # Automatic packaging script (ZIP) for submissions
├── client/                   # Frontend Application
│   ├── package.json          # React app dependencies
│   ├── vite.config.ts        # Vite + Tailwind compilation rules
│   ├── src/
│   │   ├── main.tsx          # Application entrypoint
│   │   ├── App.tsx           # React routes & loaders
│   │   ├── components/       # Reusable UI elements & Generator tabs
│   │   ├── layouts/          # TopNav, Sidebar, Dashboard shells
│   │   ├── pages/            # Dashboard, Generator, History, Analytics, etc.
│   │   ├── stores/           # Zustand state engines (history, theme, settings)
│   │   ├── hooks/            # Custom utility hooks (shortcuts, toast, PDF export)
│   │   └── utils/            # Helper formats, mock generators, constants
│   └── public/               # Static assets & public vectors
└── server/                   # Backend Application
    ├── package.json          # Node API dependencies
    ├── src/
    │   ├── index.ts          # Express startup script
    │   ├── routes/           # REST endpoints (/api/generate, /api/health)
    │   ├── controllers/      # Route request validation & handling
    │   ├── services/         # AI Providers (Mock, OpenAI, Gemini)
    │   └── utils/            # Validation, error boundary controllers
    └── .env                  # Port & API credential parameters
```

---

## ⚡ Local Setup & Execution

### Prerequisites
Make sure you have **Node.js** (v18 or higher) installed on your system.

### Step 1: Install Dependencies
Open a terminal in the project root directory (`creatoros-ai/`) and run:
```bash
npm run install:all
```
This will automatically install all frontend and backend libraries inside their respective directories.

### Step 2: Start the Development Server
To launch both the frontend and backend servers simultaneously:
```bash
npm run dev:all
```
* **Frontend UI**: Will open at [http://localhost:5173](http://localhost:5173) (or the next available port).
* **Backend API**: Runs at [http://localhost:3001](http://localhost:3001).

*(Alternatively, you can run `npm run dev` in the `client/` folder and `npm run dev` in the `server/` folder individually.)*

### Step 3: Production Build (Optional)
To compile the frontend React application for production deployment:
```bash
npm run build
```
The optimized production files will be placed inside `client/dist/`.

---

## 📦 How to Package & Share Your Project

To easily submit this project to your teacher or share it with classmates, we have provided an automated packaging script. This script bundles your entire codebase into a single, clean `.zip` file, excluding all heavy dependencies (`node_modules`), build output folders (`dist`), and hidden metadata (`.git`).

### Running the Packager:
Open your terminal in the project root and run:
```bash
node package-project.js
```
Upon completion, a file named **`creatoros-ai-submission.zip`** will be created in the root folder. You can upload or email this file directly!

---

## 🎓 School Project Information
*If you are submitting this for a class project, you can fill in your details below before exporting:*

* **Project Title**: CreatorOS AI — Ultimate Content Optimization Studio
* **Student Name**: [Your Name]
* **Class / Section**: [Your Class]
* **Roll Number**: [Your Roll Number]
* **Subject / Course**: [e.g., Computer Science / Web Development]
* **School / Institution**: [Your School Name]
* **Submission Date**: June 2026
