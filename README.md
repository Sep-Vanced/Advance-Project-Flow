# DevFlow - Developer Project Manager

A full-stack project management application built with Next.js 16, Supabase, Tailwind CSS, and shadcn/ui.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Supabase](https://img.shields.io/badge/Supabase-Enabled-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Features

- **Authentication** - Magic link login with Supabase Auth
- **Project Management** - Create, edit, and organize projects
- **Task Management** - Kanban board with drag-and-drop
- **Smart Prioritization** - Algorithm-based task prioritization
- **Progress Tracking** - Real-time progress calculation
- **Activity Feed** - Track all project activities
- **Real-time Updates** - Live UI updates with Supabase

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Supabase (Auth, Database, Storage)
- **Language**: TypeScript
- **Deployment**: Vercel

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- A Supabase account
- Git installed

## 🔧 Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd project-manager
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> **Note**: Get these values from your Supabase dashboard:
>
> - Go to Project Settings → API
> - Find "Project URL" and "anon public" key

### 4. Set Up Supabase Database

Run the SQL commands from `SUPABASE_SETUP.sql` in your Supabase SQL Editor:

1. Go to Supabase Dashboard → SQL Editor
2. Copy and paste the contents of `SUPABASE_SETUP.sql`
3. Click "Run" to execute

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
project-manager/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── auth/              # Auth callbacks
│   │   ├── dashboard/         # Protected dashboard
│   │   │   ├── projects/      # Projects pages
│   │   │   └── tasks/         # Tasks page
│   │   └── login/             # Login page
│   ├── components/
│   │   ├── task/              # Task components
│   │   └── ui/                # shadcn components
│   ├── lib/
│   │   └── supabase/          # Supabase clients
│   └── types/                 # TypeScript types
├── public/                    # Static files
├── .env.local                 # Local env variables
├── SUPABASE_SETUP.sql         # Database schema
└── package.json
```

## 🔐 Security

- Row Level Security (RLS) enabled on all tables
- Authentication required for dashboard access
- Cookie-based session management
- Server-side auth validation

## 🚢 Deployment to Vercel

### Option 1: Deploy with Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: Deploy from GitHub

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import your GitHub repository
5. Add environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"

## 📝 Environment Variables Reference

| Variable                        | Description               | Required |
| ------------------------------- | ------------------------- | -------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Your Supabase project URL | Yes      |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key    | Yes      |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org)
- [Supabase](https://supabase.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
