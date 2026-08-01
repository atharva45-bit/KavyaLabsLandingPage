# Kavya Labs - Indic AI Landing Platform

Kavya Labs is a Bengaluru-based AI research and product startup engineering low-latency, culturally aligned Large Language Models (LLMs) and voice processing solutions specifically tailored for Indian regional languages and accents.

This repository contains the **Week 1 Deliverable**: a highly polished, responsive landing page with interactive developer previews and a live simulated translation environment.

---

## 🚀 Key Features Built

### 1. Hero translation Playground
An interactive sandbox representing Kavya Labs' low-latency execution:
- **Predefined Scenarios**: Instant mock translations for key prompts (monsoon alerts, developer support, investor invitations).
- **Target Language Chips**: Toggle outputs between Hindi (हिंदी), Kannada (ಕನ್ನಡ), Tamil (தமிழ்), Telugu (తెలుగు), Marathi (मराठी), and Bengali (বাংলা).
- **Telemetry Indicators**: Displays real-time metrics showing latency in milliseconds, throughput speed, and accent confidence scores.
- **Typewriter Rendering**: Simulates streamed outputs with character-by-character animations.

### 2. Tabbed Developer API Preview
An interactive syntax-highlighted code console allowing engineers to view drop-in examples in:
- **Python SDK** (`kavya.py`)
- **JavaScript SDK** (`kavya.js`)
- **cURL Command Line**
- Includes a functional **Copy Code** button that updates text states on success.

### 3. Features Grid
Details the core capabilities of Kavya Labs' custom models:
- **Sub-50ms Latency** for real-time customer support pipelines.
- **Vernacular Accent Adaptation** supporting code-mixed vernaculars (Hinglish, Kanglish).
- **Dynamic Speech Synthesis** with local pronunciation models.
- **Enterprise Security** compliant with DPDP guidelines.

### 4. Interactive Waitlist Dialogs
Responsive popups and footer forms incorporating validation, submission loading indicators, and success confirmations.

---

## 🛠️ Tech Stack & Architecture

- **Structure**: Semantic HTML5.
- **Style**: Premium dark-mode Vanilla CSS featuring custom property variables, layout structures (Grid/Flexbox), and glassmorphism styling.
- **Logic**: ES6+ JavaScript.
- **Build System**: [Vite](https://vitejs.dev/) for lightning-fast development, asset minification, and bundling.

---

## 📦 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.0 or higher recommended)
- `npm` or `yarn`

### Installation
Clone the repository and install developer dependencies:
```bash
# Install dependencies
npm install
```

### Running Locally
To launch the hot-reloading development server:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

### Building for Production
To bundle and minify assets for deployment:
```bash
npm run build
```
This builds static assets into the `/dist` directory.

---

## 📅 Startup Roadmap (3-Week Investor Demo)

- [x] **Week 1**: High-fidelity landing page, hero translation playground, feature grids, and footer (Current).
- [ ] **Week 2**: Integrate user authentication.
- [ ] **Week 3**: Add admin dashboard and telemetry dashboards.

---

## 🏢 Contact & Address

**Founder**: Rohan Mehta  
**Head Office**: Kavya Labs AI Private Limited, 4th Floor, 80 Feet Road, Indiranagar, Bengaluru, KA 560038, India  
**Email**: [hello@kavyalabs.ai](mailto:hello@kavyalabs.ai)
