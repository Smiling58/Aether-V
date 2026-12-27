<div align="center">

<img src="./assets/banner.jpg" alt="Project Aether-V Banner" width="100%" />

# Project Aether-V · AetherDev Studio

**An interactive architecture playground, simulator, and blueprint studio for designing autonomous, multimodal browser-testing agents with neural memory and self-healing selectors.**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=08090A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![Gemini API](https://img.shields.io/badge/Gemini_API-3.5_Flash-4285F4?style=flat-square&logo=google&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](./LICENSE)

<br />

[Overview](#-overview) · [Features](#-studio-modules) · [Architecture](#-architecture) · [Quick Start](#-quick-start) · [API Reference](#-api-reference) · [Project Structure](#-project-structure)

</div>

---

## ✨ Overview

**AetherDev Studio** brings the full blueprint of **Project Aether-V** to life in a single web workspace. Rather than reading static design docs, you can explore the decoupled planner/actor architecture, trigger simulated autonomous QA runs powered by Gemini (with an automatic offline mock fallback), experiment with LoRA fine-tuning hyperparameters, estimate MVP infrastructure costs, and copy ready-to-use Python & Docker reference templates.

> **Note:** This repository runs the interactive web studio (React + Express + Gemini API). The Python, PyTorch, Playwright, ChromaDB, and Docker Compose files shown inside the **Codebase Exporter** tab are starter reference blueprints you can copy into your own agent runtime.

---

## 🧩 Studio Modules

| Module | What You Can Do |
| :--- | :--- |
| **Blueprint & Roadmap** | Inspect all 6 subsystems across 3 phases (*Ingest & Plan*, *Remember & Execute*, *Heal & Benchmark*), complete with tech stacks, 12-week milestones, and system-design talking points. |
| **Autonomous Agent Simulator** | Enter any target web app, generate a tailored test blueprint and 3 synthetic user personas, and step through an autonomous execution trace with DOM vision analysis, ChromaDB lookup logs, and self-healing recovery. |
| **Machine Learning Pipelines** | Dive into 4 interactive lab tabs: unsupervised SFT dataset synthesis, ChromaDB + DAG memory schemas, a live QLoRA loss-convergence simulator (`LR`, `Rank`, `Epochs`), and WebArena-style benchmark comparisons. |
| **Codebase Exporter** | Browse and one-click copy reference files: `agent_planner.py`, `vector_db.py`, `finetune.py`, and `docker-compose.yml`. |
| **Economics & Costs** | Model monthly MVP spend across Gemini API tokens, spot GPU fine-tuning hours, and vector database storage by adjusting concurrency, monthly test runs, and tuning cadence. |

---

## 🏗️ Architecture

Aether-V separates **high-level reasoning** (cloud multimodal planner) from **fast selector execution** (local fine-tuned specialist model), keeping state in a visual vector store to avoid navigation loops:

```mermaid
flowchart LR
  subgraph P1["Phase 1 · Ingest & Plan"]
    A["Multimodal Ingestion<br/>Playwright + DOM Tree"] --> B["Orchestrator Planner<br/>Gemini 3.5 Flash"]
  end

  subgraph P2["Phase 2 · Remember & Execute"]
    B --> C["State-Graph Memory<br/>ChromaDB + DAG"]
    C --> D["Local Specialist Actor<br/>Qwen-2.5-Coder-7B (QLoRA)"]
  end

  subgraph P3["Phase 3 · Heal & Benchmark"]
    D --> E["Self-Healing Loop<br/>Synthetic SFT + LoRA Merge"]
    E -.-> D
    D --> F["Continuous Eval<br/>Regression Benchmarks"]
  end
```

### Runtime Architecture of This App

- **Frontend (`src/`):** React 19 + TypeScript + Tailwind CSS v4 + Motion + Lucide Icons
- **Backend (`server.ts`):** Express server serving both `/api/*` endpoints and Vite middleware in development (or `dist/` in production)
- **AI Integration:** Server-side `@google/genai` SDK calling `gemini-3.5-flash` with JSON output mode — gracefully falls back to deterministic local mock payloads when `GEMINI_API_KEY` is not set

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** (or Bun, lockfile included)
- *Optional:* A [Gemini API key](https://aistudio.google.com/apikey) for live blueprint, persona, and simulation generation (the app works out of the box in offline mock mode without a key)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Smiling58/Aether-V.git
cd Aether-V

# 2. Install dependencies
npm install

# 3. Configure environment variables (optional)
cp .env.example .env
# Then open .env and set GEMINI_API_KEY="your-key-here"

# 4. Start the development server
npm run dev
```

Open **`http://localhost:3000`** in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Express + Vite development server on port `3000` (`tsx server.ts`) |
| `npm run build` | Build the frontend (`vite build`) and bundle the server (`dist/server.cjs`) |
| `npm start` | Run the production server (`node dist/server.cjs`) |
| `npm run lint` | Type-check the codebase with `tsc --noEmit` |
| `npm run clean` | Remove build artifacts (`dist/` and `server.js`) |

---

## ⚙️ Environment Variables

Defined in [`.env.example`](./.env.example):

| Variable | Required | Description |
| :--- | :---: | :--- |
| `GEMINI_API_KEY` | Optional | Enables live Gemini 3.5 Flash responses on the backend. If omitted or left as the placeholder, API routes automatically return local mock data. |
| `APP_URL` | Optional | Public URL where the app is hosted (used when deployed). |

---

## 📡 API Reference

All endpoints are served from `server.ts`:

| Method | Endpoint | Request Body | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | — | Returns server status, timestamp, and whether `GEMINI_API_KEY` is configured. |
| `POST` | `/api/generate-blueprint` | `{ "appType": string }` | Generates a synthetic data recipe, evaluation targets, and agent exploration recipe. |
| `POST` | `/api/generate-persona` | `{ "appType": string }` | Generates 3 specialized QA testing personas with cadence and target scenarios. |
| `POST` | `/api/simulate-step` | `{ "appType": string, "stepNumber": number, "previousActions": array }` | Simulates one autonomous step (thought trace, ChromaDB lookup, visual analysis, selector, and self-healing flag). |

---

## 📁 Project Structure

```text
.
├── assets/
│   └── banner.jpg                    # Repository hero banner
├── src/
│   ├── components/
│   │   ├── ArchitectureDiagram.tsx   # Interactive 6-node architecture explorer
│   │   ├── AgentSimulator.tsx        # Persona picker, browser sandbox & trace logger
│   │   ├── PipelineDetails.tsx       # Synthetic data, vector DB, SFT & benchmark tabs
│   │   ├── CodeBlueprintExporter.tsx # Copyable Python & Docker reference templates
│   │   └── CostCalculator.tsx        # Interactive MVP monthly cost estimator
│   ├── App.tsx                       # Shell layout, header status & tab router
│   ├── index.css                     # Tailwind CSS v4 entry
│   ├── main.tsx                      # React root mount
│   └── types.ts                      # Shared TypeScript interfaces
├── index.html                        # HTML entry with OpenGraph metadata
├── metadata.json                     # App metadata & capabilities
├── package.json                      # Dependencies & npm scripts
├── server.ts                         # Express backend & Gemini API routes
├── tsconfig.json                     # TypeScript configuration
├── vite.config.ts                    # Vite bundler configuration
├── .env.example                      # Environment variable template
└── LICENSE                           # MIT License
```

---

## 📄 License

Distributed under the [MIT License](./LICENSE).

<div align="center">
  <sub>Built with React, TypeScript, Vite, Tailwind CSS, Express, and the Gemini API.</sub>
</div>
