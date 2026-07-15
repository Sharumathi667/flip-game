# Zoo Match! 🐾 (Animal Memory Card Matching Game)

A beautiful, responsive, and playful web application built using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. It features a modern **glassmorphic** style and pastel colors to keep the game fun and engaging!

This project was built to demonstrate React custom hooks, state management, edge-case handling (like double clicks and rapid clicking), and deployment.

---

## 🌟 Features

- **Decoupled Game Engine Hook**: Core game rules, matchmaking logic, and stats tracking are fully managed inside a reusable custom hook (`useMemoryGame`).
- **3D Card Flip Animations**: Beautiful CSS 3D transforms that flip cards realistically upon clicking.
- **Glassmorphic Glass Panels**: Stunning translucent card designs, overlays, and stat headers backed by soft floating pastel colors.
- **Interactive Move Counter & Timer**: Tracks player moves (one pair flip = one move) and active matching time. The timer automatically starts on the very first card flip and stops once the final pair is solved.
- **Playful Win Modal**: A customized success modal overlay containing congratulations, statistics, and a quick-reset play again button.
- **Robust Edge Case Control**:
  - *Rapid-Click Prevention*: Clicking cards during a mismatch cooldown is safely disabled.
  - *Same-Card Locking*: Already flipped or matched cards are unclickable, preventing duplicate move increments.
  - *Timer Cleaning*: All intervals and timeouts are cleared upon resetting or unmounting.

---

## 🛠️ Project Structure

The project has been organized for ease of maintenance:

```
f:\flip game\
├── README.md               # Project documentation
├── package.json            # Configuration and project dependencies
├── tsconfig.json           # TypeScript configuration
├── next.config.mjs         # Next.js configurations
├── tailwind.config.js      # Tailwind scan paths
├── postcss.config.js       # PostCSS processor configurations
├── .gitignore              # Files to ignore in Git repository
└── src/
    ├── app/
    │   ├── layout.tsx      # Root document shell with SEO optimizations
    │   ├── page.tsx        # Dashboard rendering page structure and hooks integration
    │   └── globals.css     # Stylesheet for 3D flip card animations and glassmorphism
    ├── components/
    │   ├── Card.tsx        # 3D interactive flipping card element
    │   ├── Board.tsx       # 4x4 card grid manager
    │   ├── GameStats.tsx   # Top stats panel containing timer, move counts, and reset trigger
    │   └── WinModal.tsx    # Celebratory victory popup panel
    ├── hooks/
    │   └── useMemoryGame.ts # Custom core game logic hook (decoupled from the UI)
    └── utils/
        └── animals.ts      # Game metadata, labels, colors, and shuffling logic
```

---

## 🚀 How to Run Locally

Follow these steps to set up and run the game on your local computer:

### 1. Install Dependencies
Open your command terminal, navigate into the project directory, and run:
```bash
npm install
```

### 2. Launch Development Server
Start the local Next.js dev server:
```bash
npm run dev
```

### 3. Open in Browser
Visit `http://localhost:3000` in your web browser to play the game!

---

## 🚢 How to Deploy

### Option A: Deploying via GitHub & Vercel Dashboard (Recommended)

1. **Initialize Git and Commit Files**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Zoo Match memory game"
   ```
2. **Push Code to GitHub**:
   Create a new public or private repository on GitHub (without a README or `.gitignore` file), and run:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
3. **Deploy to Vercel**:
   - Go to [Vercel](https://vercel.com) and log in.
   - Click **Add New...** -> **Project**.
   - Import your GitHub repository `YOUR_REPO_NAME`.
   - Vercel automatically detects Next.js settings. Click **Deploy**.
   - Your project is live in minutes!

---

### Option B: Deploying via Vercel CLI

If you prefer using the terminal command-line:

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```
2. **Deploy directly from project root**:
   ```bash
   vercel
   ```
   Follow the prompts to log in, link the project, and create a deployment draft.
3. **Deploy to Production**:
   ```bash
   vercel --prod
   ```
