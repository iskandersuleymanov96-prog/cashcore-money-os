# CashCore — Personal Money OS

A comprehensive financial management system for tracking capital, setting goals, modeling scenarios, and growing income.

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion
- **Backend**: Supabase (PostgreSQL, Auth, Realtime)
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod
- **State**: Zustand
- **Deployment**: Vercel

## Features

- **Dashboard** — Overview of capital, income, expenses, net result, and goal progress
- **Income Tracker** — Track income by category with status management
- **Expense Tracker** — Categorize expenses as Asset / Liability / Neutral with analytics
- **Financial Goals** — Set targets, track progress, manage deadlines
- **Compound Interest Calculator** — Model wealth growth with projections
- **Scenario Builder** — Model different income scenarios with probability
- **Daily Money Actions** — Track daily actions that grow capital

## Getting Started

```bash
npm install
cp .env.local.example .env.local
# Fill in Supabase credentials
npm run dev
```

## Database

Run `supabase/schema.sql` in your Supabase SQL Editor to create all required tables with Row Level Security.

## Architecture

Built as a scalable SaaS foundation ready for:
- Subscriptions & billing
- AI Financial Coach
- AI Scenario Generator
- Telegram Bot integration
- Mobile App
- Premium version

## License

MIT
