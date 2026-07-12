# FeedbackPulse 🚀

FeedbackPulse is an immersive, interactive Product Management co-pilot designed to analyze raw user reviews, extract actionable insights, build prioritized roadmaps, and categorize user feedback in real time. 

It provides product managers with both a fast local classification engine and advanced Google Gemini AI integration to summarize feedback datasets instantly.

---

## 🗺️ System Workflow & Architecture

The following diagram illustrates how FeedbackPulse processes user reviews and updates the dynamic dashboard interface:

```mermaid
graph TD
    A[User Inputs Reviews & App Name] --> B{Gemini API Key Configured?}
    B -- Yes --> C[Call Gemini AI API - gemini-2.5-flash]
    B -- No --> D[Run Local Keywords Heuristics Classifier]
    
    C --> E[Extract Theme Counts, Sentiment, Pain Points & Roadmap]
    D --> E
    
    E --> F[Render Results Dashboard]
    F --> G[Render Dynamic SVG Gradient Chart]
    F --> H[Render Sentiment & Pain Points lists]
    F --> I[Render Prioritized Timeline Roadmap]
    
    G -- Click Bar / Legend --> J[Apply Global Filter Theme]
    J --> K[Re-calculate Sentiment for Selected Theme]
    J --> L[Filter Pain Points & Roadmap list dynamically]
    J --> M[Filter Annotated Feedback Feed]
    
    M -- Click Clear Filter --> N[Restore All Themes View]
```

---

## ✨ Features

- 🌌 **Cosmic Glassmorphism UI**: Beautiful, interactive panel interface with responsive neon glows and clean fonts.
- 🎨 **Distinct Section Visual Tints**: The interface is color-coded by workspace areas:
  - **Research Dataset**: Cyber-indigo glassy tint.
  - **Dashboard & Pain Points**: Cosmic royal-purple tint.
  - **Prioritized Roadmap**: Nebula magenta/rose tint.
  - **Categorized Reviews Feed**: Teal/emerald tint.
- 📊 **Interactive SVG Bar Chart**: Visualizes theme counts using dynamic linear gradients, hover glows, and x-axis labels.
- ⚡ **Global Filtering**: Click any bar in the chart or a theme legend to filter sentiment calculations, pain points, roadmap items, and feedback lists dynamically.
- 🧠 **Dual Analysis Modes**:
  - **Gemini AI**: Generates professional PM justifications, prioritized roadmap tasks, and action features.
  - **Local Heuristics**: Lightweight keyword matching fallback running entirely client-side.
- 📤 **Executive Exporters**: One-click PDF report layout and CSV annotation extraction.

---

## 🛠️ Getting Started & Local Setup

FeedbackPulse is built as a static application (HTML5, Vanilla CSS3, Javascript ES6) and does not require node installations or compilers.

### 1. Run the Application
To run the server locally, open your terminal inside the project directory and start a web server:

**Using Python:**
```bash
python -m http.server 8000
```
**Using Node (npx):**
```bash
npx serve
```
Open [http://localhost:8000/](http://localhost:8000/) in your web browser.

### 2. Configure Gemini AI (Optional)
To use advanced AI analysis:
1. Obtain a free API key from [Google AI Studio](https://aistudio.google.com/).
2. Click the **Gemini AI** configuration badge in the top-right header of FeedbackPulse.
3. Paste your key and click **Save Configuration**. The indicator dot will turn green (Online).

---

## 📁 File Structure

- [index.html](file:///c:/Users/ADMIN/ProductFeedbackAnalysis/index.html): The page layout containing stats cards, tab controls, chart container, pain points list, and API config modal.
- [style.css](file:///c:/Users/ADMIN/ProductFeedbackAnalysis/style.css): The CSS stylesheet implementing custom variables, background blobs, glassmorphic filters, neon cards, and print styles.
- [app.js](file:///c:/Users/ADMIN/ProductFeedbackAnalysis/app.js): Core controller handling local categorization heuristics, Gemini API calls, SVG rendering, and reactive filter states.

---

## 📈 Analysis Themes

FeedbackPulse categorizes reviews into six standard industry dimensions:
1. **Delivery Issues**: Shipping delay, parcel tracking, rider routing.
2. **UI Problems**: Usability, layout layout, navigation contrast, text sizes.
3. **Payment Bugs**: Gateway timeout, billing duplicates, failed transfers.
4. **Customer Support**: Bot response loops, ticket delay, help channels.
5. **Pricing**: High costs, service markups, value subscriptions.
6. **Performance**: Crash logs, memory lags, battery drain, loading times.
