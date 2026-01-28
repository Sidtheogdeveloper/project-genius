# Project Genius

> AI-powered project planning and validation platform that transforms your ideas into actionable development blueprints.

![ProjectGenius AI](https://img.shields.io/badge/ProjectGenius-AI%20Powered-6366f1?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🚀 Overview

ProjectGenius is a comprehensive project planning tool that leverages artificial intelligence to help developers, product managers, and entrepreneurs transform raw ideas into structured, actionable project plans. Whether you're starting a new venture or validating an existing concept, ProjectGenius provides the insights you need to succeed.

## ✨ Features

### 🎯 AI Project Generation
Transform your project ideas into comprehensive development blueprints with:
- **Automatic Tech Stack Recommendations** - Get optimal technology suggestions based on your project type
- **Feature Breakdown** - Detailed feature lists with implementation priorities
- **Timeline Estimation** - Realistic development timeline projections
- **Architecture Planning** - Suggested system architecture and design patterns

### ✅ Project Validation
Validate your existing project plans and get expert feedback:
- **Comprehensive Scoring** - Multi-dimensional analysis of your project viability
- **Risk Assessment** - Identify potential challenges before they become problems
- **Improvement Suggestions** - Actionable recommendations to strengthen your plan
- **Market Analysis** - Insights into market fit and competitive positioning

### 💬 Interactive AI Chat
Engage in dynamic conversations about your project:
- **Context-Aware Responses** - AI understands your project specifics
- **Iterative Refinement** - Ask follow-up questions to dive deeper
- **Expert Guidance** - Get advice on technical and business decisions
- **Real-time Suggestions** - Instant feedback as you develop your ideas

### 📊 Project History
Keep track of all your project analyses:
- **Persistent Storage** - Never lose your project insights
- **Easy Access** - Quick retrieval of past analyses
- **Progress Tracking** - See how your ideas evolve over time

### 🗺️ Smart Roadmap Generator
Create actionable implementation timelines:
- **Week-by-Week Planning** - Structured timeline based on your availability
- **Milestone Tracking** - Clear goals with deliverables for each phase
- **Task Prioritization** - Categorized tasks with effort estimates
- **Customizable Parameters** - Adjust for team size, experience level, and hours per week

### 📤 Shareable Project Links
Share your project analyses with the world:
- **Public URLs** - Generate unique shareable links for any project
- **Social Sharing** - One-click sharing to LinkedIn, Twitter, and WhatsApp
- **View Analytics** - Track how many people viewed your shared projects
- **Professional Preview Cards** - Rich previews when shared on social platforms

### 📄 Export & Share
Share your project plans professionally:
- **PDF Export** - Generate polished PDF documents
- **Copy to Clipboard** - Quick sharing of key insights
- **Professional Formatting** - Clean, presentation-ready outputs

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router v6
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **Authentication**: Supabase Auth
- **AI Integration**: Advanced language models for intelligent analysis

## 🏁 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or bun package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ProjectGenius-ai
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Add your Supabase credentials
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (shadcn/ui)
│   ├── GenerateForm/   # Project generation form
│   ├── ValidateForm/   # Project validation form
│   ├── ProjectChat/    # AI chat interface
│   └── ProjectOutput/  # Results display
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and services
├── pages/              # Route components
├── types/              # TypeScript type definitions
└── integrations/       # External service integrations
```

## 🎨 Design System

ProjectForge uses a custom design system built on Tailwind CSS with:
- **Semantic color tokens** for consistent theming
- **Dark/Light mode support** with smooth transitions
- **Responsive design** for all device sizes
- **Subtle animations** for enhanced user experience
- **Glass morphism effects** for modern aesthetics

## 🔐 Authentication

The platform supports secure user authentication:
- Email/Password sign-up and login
- Session persistence
- Protected routes for authenticated features
- User profile management

## 📱 Responsive Design

ProjectForge is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1440px+)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [React](https://react.dev/) for the powerful UI library
- [Supabase](https://supabase.com/) for the backend infrastructure

---

<p align="center">
  Made with ❤️ by the Siddharth Madhu
</p>
