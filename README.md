# ⛏ CoalMine IQ — Smart Mine Analytics Dashboard

A production-grade, real-time mine analytics dashboard built with HTML, CSS, and Chart.js.

## ✨ Features

| Feature | Description |
|---|---|
| 📊 Coal Production Data | Daily/weekly output tracking, shift-wise logs, layer breakdown |
| 🔮 Predictive Analysis | 30-day ML forecast, failure probability charts, alert system |
| ⚙️ Machine Monitoring | Real-time sensor data, vibration & temperature gauges, uptime |

---

## 🚀 Deploy to GitHub Pages — Step-by-Step

### Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and log in
2. Click the **"+"** icon (top-right) → **"New repository"**
3. Set:
   - **Repository name:** `mine-analytics-dashboard`
   - **Visibility:** Public ✅
   - **DO NOT** initialize with README (you already have one)
4. Click **"Create repository"**

---

### Step 2: Install Git (if not installed)

**Windows:**
```
Download from https://git-scm.com/download/win and install
```

**Mac:**
```bash
brew install git
```

**Ubuntu/Linux:**
```bash
sudo apt install git -y
```

---

### Step 3: Initialize Git in Your Project Folder

Open terminal in your project folder (`mine-dashboard/`) and run:

```bash
git init
git add .
git commit -m "Initial commit: Smart Mine Analytics Dashboard"
```

---

### Step 4: Connect to GitHub and Push

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/mine-analytics-dashboard.git
git branch -M main
git push -u origin main
```

---

### Step 5: Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** tab
3. Scroll down to **"Pages"** (left sidebar)
4. Under **"Branch"**, select `main` and `/ (root)` folder
5. Click **Save**
6. Wait ~60 seconds, then visit:
   ```
   https://YOUR_USERNAME.github.io/mine-analytics-dashboard/
   ```

✅ **Your dashboard is live!**

---

## 📁 Project Structure

```
mine-dashboard/
├── index.html          ← Main dashboard (entry point)
├── README.md           ← This file
└── src/
    ├── style.css       ← All styling (dark industrial theme)
    ├── data.js         ← Mock mine data (replace with real API)
    ├── charts.js       ← Chart.js configurations
    └── app.js          ← Tab navigation, table, live updates
```

---

## 🔄 Updating Your Dashboard

After making changes:

```bash
git add .
git commit -m "Update: describe what you changed"
git push origin main
```

GitHub Pages auto-updates within ~30 seconds.

---

## 🔌 Connecting Real Data

Replace mock data in `src/data.js` with API calls:

```javascript
// Example: fetch from your backend
async function loadProductionData() {
  const res = await fetch("https://your-api.com/api/production");
  const data = await res.json();
  // update charts with data
}
```

---

## 🛠 Tech Stack

- **HTML5 / CSS3 / Vanilla JS** — No build tools required
- **Chart.js 4.4** — All charts
- **Google Fonts** — Exo 2, Rajdhani, Share Tech Mono

---

## 📸 Tabs Overview

1. **Coal Production** — KPI cards, bar chart (actual vs target), donut by seam, shift log table with CSV export
2. **Predictive Analysis** — Forecast chart with confidence bands, risk bar chart, live alert feed
3. **Machine Monitoring** — Individual machine cards with live gauges, sensor trend chart, maintenance donut
