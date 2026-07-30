# 🎓 Smart Campus Marketplace

A modern web application for BCA students to **buy and sell used books, electronics, and lab equipment** within campus — built with Next.js 14, Supabase, and Tailwind CSS, deployed on Vercel.

---

## 📋 Features

- 🏠 **Home Page** — Responsive grid of campus listings pulled from Supabase
- 📝 **Sell Page** — Form to create new listings (title, description, price, category, image)
- 🔒 **Row Level Security** — Users can only edit/delete their own listings
- 📱 **Mobile-First Design** — Fully responsive layout using Tailwind CSS
- ⚡ **Next.js App Router** — Fast server-side rendering with Next.js 14

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | Next.js 14 (App Router), React 18 |
| Styling    | Tailwind CSS v3                   |
| Database   | Supabase (PostgreSQL)             |
| Auth       | Supabase Auth                     |
| Hosting    | Vercel                            |
| Language   | TypeScript                        |

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── page.tsx          # Home page — listings grid
│   ├── sell/             # Sell page — create listing form
│   └── globals.css       # Global styles
├── components/           # Reusable UI components
├── data/                 # Dummy/seed data
├── lib/                  # Supabase client & utilities
└── types/                # TypeScript type definitions
```

---

## 🗄️ Database Schema

### `profiles`
| Column       | Type      | Notes                          |
|--------------|-----------|--------------------------------|
| id           | uuid (PK) | References auth.users          |
| full_name    | text      |                                |
| roll_number  | text      |                                |
| created_at   | timestamp | Default: now()                 |

### `listings`
| Column      | Type      | Notes                                        |
|-------------|-----------|----------------------------------------------|
| id          | uuid (PK) | Auto-generated                               |
| seller_id   | uuid (FK) | References profiles.id                       |
| title       | text      |                                              |
| description | text      |                                              |
| price       | numeric   |                                              |
| category    | text      | Books, Electronics, or Lab Equipment         |
| image_url   | text      | Nullable                                     |
| created_at  | timestamp | Default: now()                               |

---

## 🔐 Security (Row Level Security)

- Any authenticated user can SELECT from listings
- A user can INSERT/UPDATE/DELETE only rows where seller_id = auth.uid()

---

## ⚙️ Getting Started

### Prerequisites

- Node.js 18+
- A Supabase project
- A Vercel account (for deployment)

### 1. Clone the Repository

```bash
git clone https://github.com/deekshaaganiger/smart-campus-marketplace.git
cd smart-campus-marketplace
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## 📦 Build Phases

| Phase | Description                                              | Status |
|-------|----------------------------------------------------------|--------|
| 1     | Scaffold Next.js + Tailwind app with dummy data          | Done   |
| 2     | Create Supabase tables and RLS policies                  | Done   |
| 3     | Wire homepage to real Supabase data + build /sell form   | Done   |
| 4     | Deploy to Vercel                                         | Done   |

---

## 🚫 Out of Scope

- Payments / Checkout
- Full authentication flow (optional bonus)
- AI-powered semantic search (optional bonus)

---

## 📄 License

This project is for academic/learning purposes as part of a BCA curriculum project.

---

## 👩‍💻 Author

**Deeksha Aganiger**
GitHub: https://github.com/deekshaaganiger
