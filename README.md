<div align="center">

# 📊 OmniViz AI
### Enterprise Autonomous Data Intelligence & Visual Analytics Suite

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)
![Next.js](https://img.shields.io/badge/Next.js-14.2_App_Router-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=for-the-badge&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-purple?style=for-the-badge&logo=framer)
![Recharts](https://img.shields.io/badge/Recharts-2.13-22c55e?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

<p align="center">
  <b>Turn raw CSV, Excel, TSV, and JSON datasets into executive KPI dashboards, statistical anomaly scans, and multi-model AI insights in seconds.</b>
</p>

[✨ Features](#-features-matrix) • [🚀 Quick Start](#-quick-start-local-setup) • [🧠 AI Engine Cascade](#-multi-model-ai-engine) • [🔐 Authentication](#-enterprise-authentication) • [🌐 Deploy to Vercel](#-deploy-to-vercel)

---

</div>

## 🌟 Overview

**OmniViz AI** is a production-grade enterprise data intelligence platform designed for executives, analysts, and engineering teams. Instead of spending hours manually configuring BI tools or writing Python scripts, users can simply **drop any dataset** into OmniViz to immediately unlock:

1. **Autonomous Executive Dashboards**: Auto-generates high-level KPI cards and multi-axis charts tailored to the dataset's schema.
2. **Multi-Model AI Data Analyst**: Conversational interface backed by **Mistral AI**, **Groq LPU (Llama 3.1 8B Instant / 3.3 70B)**, **Google Gemini (1.5 Flash / 2.0 Flash)**, and **OpenRouter (DeepSeek / Nemotron)** with smart failover.
3. **Statistical Anomaly Surveillance**: Computes Z-Scores ($|z| > 2.5$), IQR dispersions, null distributions, and schema completeness.
4. **Visual Chart Studio**: Interactive Recharts builder with 10+ visualization modes, custom color palettes, aggregations, and dual-axis overlays.
5. **Code & Warehouse Workspace**: Instant generation and in-browser testing of Python (Pandas/Matplotlib), SQL (Snowflake/BigQuery/PostgreSQL), and JavaScript queries.
6. **Corporate Presentation Export**: Export to high-res PNG canvas, formatted multi-page PDF executive briefs, clean CSVs, and Markdown.

---

## 📸 Architecture & Workflow

```mermaid
flowchart TD
    A[📂 Drop Dataset: CSV / Excel / JSON] --> B[⚡ In-Browser Schema Engine]
    B --> C[📊 Auto-Detect Types & Statistics]
    B --> D[⚠️ Z-Score Anomaly & Dispersion Scan]
    
    C --> E[📈 Executive Dashboard Generator]
    C --> F[🎨 Visual Chart Studio]
    C --> G[🔍 Interactive Data Explorer]
    
    H[💬 Natural Language Query] --> I{🧠 Smart Auto-Router}
    I -->|Statistical Precision| J[Mistral AI]
    I -->|Sub-second LPU| K[Groq Llama 3.1 / 3.3]
    I -->|Multimodal Reasoning| L[Gemini 1.5 / 2.0 Flash]
    I -->|High Reasoning| M[OpenRouter DeepSeek]
    
    J & K & L & M --> N[🤖 Structured JSON & Chart Specs]
    N --> E
    N --> O[💻 Production Python & SQL Code]
    
    E --> P[📑 1-Click PDF / PNG Export]
```

---

## ⚡ Features Matrix

| Module | Features & Capabilities |
| :--- | :--- |
| **📂 Dataset Ingestion** | Drag-and-drop CSV, TSV, Microsoft Excel (`.xlsx`, `.xls`), and JSON. Includes **3 ready-to-test sample datasets** (SaaS Revenue & MRR, Global E-Commerce Sales, AI Accelerators Benchmark). |
| **🧠 Multi-Model Cascade** | Ultra-low latency inference with automatic failover across Mistral AI, Groq LPU, Gemini 1.5 Flash, and DeepSeek on OpenRouter. |
| **🔐 Authentication** | Enterprise OAuth 2.0 PKCE via Google Workspace & GitHub, plus **Zero-Config 1-Click Instant Demo Mode** for testing. |
| **📈 Visual Chart Studio** | Vertical Bar, Horizontal Bar, Smooth Line, Area with Gradient Fill, Scatter Plot, Donut, Pie, Radar, and Composed Dual-Axis (Bar + Line). |
| **🔍 Schema & Anomaly Audit** | Auto-inferred data types (`number`, `string`, `date`, `category`), Mean, Median, Std Dev, Min, Max, and Z-score outlier alerts. |
| **💻 Code Sandbox** | Production Python Pandas / Seaborn plotting scripts, SQL warehouse queries, and live in-browser JS transformation engine. |
| **📑 Presentation Export** | High-res PNG screenshot (`html2canvas`), multi-section Executive PDF Report (`jspdf`), CSV, and Markdown. |

---

## 🧠 Multi-Model AI Engine

OmniViz AI comes pre-configured with multi-provider fallbacks:

```
                  ┌─────────────────────────────────────┐
                  │          OmniViz AI Engine          │
                  └──────────────────┬──────────────────┘
                                     │
           ┌─────────────────────────┼─────────────────────────┐
           ▼                         ▼                         ▼
   🔮 Mistral AI               ⚡ Groq Cloud             ✨ Google Gemini & DeepSeek
  (mistral-small-latest)     (Llama 3.1 8B Instant)      (Gemini 1.5 Flash + DeepSeek)
   • Precision reasoning      • Sub-second latency        • High-context window
   • Statistical rigor        • Accelerated LPU engine    • Multimodal & Deep analysis
```

### Supported Models & Providers:
- **Mistral AI**: `mistral-small-latest` (Primary statistical reasoning)
- **Groq Cloud**: `llama-3.1-8b-instant` (Primary) · `llama-3.3-70b-versatile` (Fallback)
- **Google Generative AI**: `gemini-1.5-flash` · `gemini-2.0-flash`
- **OpenRouter**: `deepseek/deepseek-chat` · `nvidia/nemotron-3-super-120b-a12b:free`

---

## 🔐 Enterprise Authentication

OmniViz AI features a dedicated company authentication suite at `/login` with:
- **Google OAuth 2.0**: Single sign-on with corporate Google Workspace accounts.
- **GitHub Enterprise OAuth**: Developer and data engineer authentication.
- **Instant Demo Mode**: 1-click access allowing any user or stakeholder to immediately explore the entire platform without requiring developer console callback setup.

---

## 🚀 Quick Start (Local Setup)

### 1. Clone the Repository
```bash
git clone https://github.com/vishal-kumar9032/omniviz-ai.git
cd omniviz-ai
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file (or copy `.env.example`):
```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_super_secret_key_here

# OAuth Providers (Google & GitHub)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Groq LLM Provider
GROQ_API_KEY=your_groq_api_key
GROQ_BASE_URL=https://api.groq.com/openai/v1
GROQ_CHAT_MODEL=llama-3.3-70b-versatile
GROQ_FALLBACK_MODEL=llama-3.1-8b-instant

# Google Gemini LLM Provider
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_API_KEY=your_gemini_api_key
GEMINI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai
GEMINI_CHAT_MODEL=gemini-1.5-flash
GEMINI_FALLBACK_MODEL=gemini-2.0-flash

# Mistral LLM Provider
MISTRAL_API_KEY=your_mistral_api_key
MISTRAL_BASE_URL=https://api.mistral.ai/v1
MISTRAL_CHAT_MODEL=mistral-small-latest

# OpenRouter LLM Provider
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
OPENROUTER_MODEL=deepseek/deepseek-chat
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deploy to Vercel

OmniViz AI is built natively on the **Next.js 14 App Router** and deploys to Vercel in 1 click:

1. Push this repository to GitHub.
2. Visit **[vercel.com/new](https://vercel.com/new)** and import `vishal-kumar9032/omniviz-ai`.
3. In the **Environment Variables** panel, paste your environment keys from `.env`.
4. Click **Deploy**. Vercel will build the optimized production package and serve it on a global edge network.

---

## 🧪 Testing the Application (Drop & Try)

1. Open the application at `http://localhost:3000`.
2. Click any of the **3 pre-loaded datasets**:
   - **SaaS Revenue & Customer Cohorts**
   - **Global E-Commerce Sales & Profitability**
   - **AI Accelerators Benchmark & Energy Efficiency**
3. Or drag & drop your own **CSV / Excel / JSON** file.
4. Watch as OmniViz immediately creates:
   - Executive KPI summary cards
   - Recommended multi-dimensional charts
   - Autonomous AI statistical audit
5. Click **AI Analyst** in the navbar to ask questions like:
   - *"What are the top 3 drivers of profit?"*
   - *"Plot a comparison between efficiency and power consumption"*
   - *"Find anomalies and outliers in the dataset"*

---

## 📄 License

Distributed under the **MIT License**.