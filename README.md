# ⚡ FitTrack — Fitness Tracker Web App

A full-featured, responsive fitness tracking application built with **React 18**, **Vite**, and **Recharts**. Log workouts, track calories burned, monitor weekly goals, and visualize your progress with interactive charts.

> **Live Demo:** Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com) in one click — no backend required.

---

## 📸 Screenshots

| Login | Dashboard |
|-------|-----------|
| Sign in securely | View stats & charts |

| Add Workout | History |
|-------------|---------|
| Log sessions | Browse & filter past workouts |

---

## 🚀 Features

- **🔐 Authentication** — Register / Login with password hashing (btoa), JWT-style session via localStorage
- **📊 Dashboard** — Live stats: total workouts, calories, active days + area chart + pie chart
- **➕ Add Workout** — 6 workout types, auto calorie estimation, notes
- **📋 History** — Search, filter by type, sort, paginate, edit & delete with confirmation
- **🎯 Goals** — Editable weekly & daily targets with animated progress bars + 4-week trend chart
- **📱 Fully Responsive** — Mobile sidebar, adaptive grids for 320px–4K
- **💾 Persistent Storage** — All data saved to localStorage, no backend needed

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite 5 |
| Routing | React Router v6 |
| Charts | Recharts 2 |
| Styling | Pure CSS (no frameworks) |
| State | React Context + localStorage |
| Icons | Custom inline SVG |
| Deploy | Vercel / Netlify |

---

## ⚡ Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/fittrack-app.git
cd fittrack-app

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

---

## 🌍 Deploy

### Vercel (Recommended)
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your repo — Vercel auto-detects Vite
4. Click **Deploy** ✅

### Netlify
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site**
3. Connect your repo — `netlify.toml` handles build & redirects
4. Click **Deploy site** ✅

---

## 📁 Project Structure

```
fittrack-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Icon.jsx          # Inline SVG icon system
│   │   ├── Layout.jsx        # App shell (sidebar + outlet)
│   │   └── Sidebar.jsx       # Responsive nav sidebar
│   ├── context/
│   │   └── AppContext.jsx    # Global state (auth, workouts, goals)
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── AddWorkout.jsx
│   │   ├── WorkoutHistory.jsx
│   │   └── Goals.jsx
│   ├── utils/
│   │   └── constants.js      # Workout types, helpers, seed data
│   ├── App.jsx               # Routes + auth guards
│   ├── main.jsx
│   └── index.css             # Global styles + responsive CSS
├── .github/workflows/
│   └── deploy.yml            # GitHub Actions CI
├── vercel.json
├── netlify.toml
├── vite.config.js
└── package.json
```

---

## 🎮 Demo Account

Click **"Try Demo Account"** on the login page — pre-loaded with 30 days of sample workout data, no sign-up required.

---

## 🔮 Future Enhancements

- [ ] Backend API (Node.js + Express + MongoDB)
- [ ] JWT authentication with refresh tokens
- [ ] Integration with fitness wearables (Fitbit, Garmin)
- [ ] AI-powered workout recommendations
- [ ] Social features & leaderboards
- [ ] Nutrition & diet tracking
- [ ] Mobile app (React Native)
- [ ] Export data as CSV / PDF

---

## 📄 License

MIT © 2025 — Free to use for personal projects and internship submissions.
