# Learning Dashboard

A responsive learning dashboard built with Next.js, TypeScript, Tailwind CSS, Supabase, and Framer Motion. The application displays course progress, learning statistics, and activity insights through a modern dashboard interface.

## Features

* Responsive dashboard layout
* Server-side data fetching with Next.js Server Components
* Supabase database integration
* Dynamic course cards with icon rendering
* Animated progress bars using Framer Motion
* Staggered card entrance animations
* Hover interactions and smooth transitions
* Loading skeleton for improved user experience
* Semantic HTML structure for accessibility
* Mobile, tablet, and desktop responsive design

## Tech Stack

* Next.js 15
* TypeScript
* Tailwind CSS
* Supabase
* Framer Motion
* Lucide React

## Project Structure

```text
app/
├── page.tsx
├── loading.tsx

components/
├── Sidebar.tsx
├── HeroTile.tsx
├── CourseCard.tsx
├── ActivityTile.tsx

lib/
├── supabase.ts

types/
├── course.ts
```

## Database Schema

### courses

| Column     | Type      |
| ---------- | --------- |
| id         | uuid      |
| title      | text      |
| progress   | integer   |
| icon_name  | text      |
| created_at | timestamp |

## Design Decisions

### Server Components

The main dashboard page uses a Server Component to fetch course data directly from Supabase. This reduces client-side work and improves performance.

### Semantic HTML

Semantic tags such as `main`, `nav`, `section`, and `article` were used instead of generic div elements to improve accessibility and maintainability.

### Framer Motion

Framer Motion was used to implement:

* Hover scaling effects
* Staggered card entrance animations
* Animated progress bars

### Loading State

A dedicated `loading.tsx` skeleton screen was implemented to provide visual feedback while data is being fetched.

## Challenges Faced

* Configuring Supabase Row Level Security (RLS)
* Mapping dynamic icons from database values
* Combining Server Components with Client Components for animations
* Creating responsive layouts across different screen sizes

## Local Setup

1. Clone the repository

```bash
git clone <repository-url>
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env.local` file

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

4. Start development server

```bash
npm run dev
```

## Deployment

The application is deployed on Vercel.

## Future Improvements

* User authentication
* Real analytics integration
* Course filtering and search
* Dark/light theme toggle
* Real activity tracking
