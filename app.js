// Mock Datasets for Demo
const MOCK_DATASETS = {
    fooddash: {
        name: "FoodDash",
        reviews: [
            "The food arrived 45 minutes late, and it was freezing cold. Terrible delivery service!",
            "Why did the rider leave my food at the wrong door? I had to walk around looking for it.",
            "Every time I try to add my credit card, the app freezes at checkout and I have to restart.",
            "The delivery fee is $8 now, which is more than the actual coffee I ordered! Too expensive.",
            "I got charged twice for my order last night, but my history only shows one order. Please refund.",
            "The search bar in the app is so lagging, I type and the screen freezes for 3 seconds.",
            "I tried contacting support, but the chatbot got stuck in a loop and never connected me to a human.",
            "The new checkout layout is so confusing. It took me 5 minutes to find the discount code field.",
            "My courier took a ridiculous route, driving away from my house before coming back. Cold meal again.",
            "Payment page says error 404 whenever I try paying through Apple Pay. Fix it!",
            "I love the restaurants but the app is so slow, it drains my battery in minutes.",
            "The customer service representative closed my chat ticket before even resolving my missing item complaint.",
            "The prices in the app are marked up by 25% compared to the in-store menu. Ridiculous pricing.",
            "The app crashed three times when I was choosing toppings for my pizza. Infuriating UI!",
            "Deliveries are always delayed on rainy days, there's never enough riders and they charge massive surge fees.",
            "Can't change my delivery address while the order is being prepared. The button is grayed out.",
            "Double checkout billing happened to me twice this week. Money was debited, but order failed.",
            "The text font on the restaurant menu is way too small. I can't read the ingredients.",
            "Customer support offered me a $2 voucher for a $30 order that arrived entirely spilled. Joke.",
            "I keep getting checkout errors saying 'authentication failed' when my bank app is working fine.",
            "It would be great to filter by delivery fee. Right now it's hard to find cheap delivery options.",
            "The application takes forever to load the home page. The loading spinner just keeps spinning.",
            "The map inside the app shows the driver is at the restaurant when they are actually at my door.",
            "Why does the app require location access always? It should only need it while using the app.",
            "No support email or phone number. I'm stuck with a broken delivery and a dumb robot."
        ]
    },
    paybuddy: {
        name: "PayBuddy",
        reviews: [
            "My transaction failed but the money was debited from my bank account. Where is my cash?",
            "The face recognition scanner fails 80% of the time, forcing me to type a long PIN code.",
            "Sent support an urgent message regarding a locked account, still no response after 3 days.",
            "The UI design is too cluttered. There are too many buttons on the home screen.",
            "Why is there a 2% fee on every bank transfer? This is way too expensive for a digital wallet.",
            "The app crashes immediately upon opening on my Android phone. Cannot access my funds.",
            "I tried to transfer money to my friend, but it got stuck in 'pending' status for 24 hours.",
            "The support agent told me they'd escalate my issue, but I haven't heard back in a week.",
            "The dark mode is poorly designed; the text contrast is so low I can barely see my balance.",
            "Charging high maintenance fees monthly without any clear notice. Unfair pricing!",
            "I keep getting payment errors at checkout when using scan-to-pay QR codes.",
            "The transaction history page takes a solid 10 seconds to load. Unacceptable performance.",
            "Customer service helpline is always busy. There is no way to reach a real representative.",
            "The buttons for 'Request' and 'Send' look identical. I accidentally requested money from my boss.",
            "App froze during a high-value transfer. I was terrified my money was lost in transit.",
            "Cannot link my bank card, it keeps throwing a generic 'Verification Error' with no detail.",
            "The cash back rewards have been cut in half. The pricing and loyalty rewards are no longer worth it.",
            "The app consumes too much background memory and drains battery life.",
            "I was double charged on my utility bill payment through the app. Support was not helpful.",
            "Trying to update my KYC documents in the app fails at the scanner screen every single time.",
            "The pop-up ads for credit lines inside the wallet app are super annoying and clutter the UI.",
            "Support chatbot just tells me to read the FAQ. The FAQ doesn't cover blocked card issues!",
            "Very high exchange rate fees for international payments. Better to use regular bank cards.",
            "The logout button is hidden deep inside settings. It should be easily accessible for security."
        ]
    },
    shopswift: {
        name: "ShopSwift",
        reviews: [
            "My package was marked as delivered but it never arrived. Support is ignoring my requests.",
            "The search filters are completely broken. I filter for 'red shirt' and it shows blue socks.",
            "Double billed for my order during check out. It took two weeks to get my refund back.",
            "The return shipping fee is half the price of the item itself. Not buying from here again.",
            "The app interface is very laggy, scrolling through product images is not smooth at all.",
            "Customer service chat keeps disconnecting. I've had to explain my issue to three different agents.",
            "My delivery was delayed by a week with no notification or status update on the tracking page.",
            "The checkout page layout is messy on mobile screens. The place order button is cut off.",
            "Payment failed three times but my credit card statement shows a pending charge. Frustrating.",
            "Item descriptions are very brief and lack dimensions. The UI needs better specs presentation.",
            "The courier left the box in the rain and the contents were ruined. The seller refuse to replace it.",
            "Why did the app subscription price double without warning? Subscriptions are too expensive.",
            "Adding items to the cart is slow, there's a 2-second delay before the cart count updates.",
            "Help center section is a maze. It is impossible to find a link to chat with a human.",
            "The checkout form doesn't autocomplete my shipping address. Such a basic UI oversight.",
            "I keep getting payment gateway connection timeout errors during checkout.",
            "Delivery package arrived damaged with items missing. Support claims it's the courier's fault.",
            "Prices changes dynamically in the cart while I am checking out. Fraudulent pricing practice.",
            "The app crashes every time I try to upload a photo of the damaged item for returns.",
            "Unable to track my parcel because the tracking link just shows a blank screen in the app."
        ]
    }
};

// Keyword Map for Local Heuristics
const THEME_KEYWORDS = {
    'Delivery Issues': ['delivery', 'late', 'cold', 'driver', 'courier', 'arrive', 'delay', 'rider', 'shipping', 'package', 'parcel', 'track', 'spilled', 'delayed'],
    'UI Problems': ['ui', 'ux', 'layout', 'screen', 'button', 'look', 'confusing', 'font', 'cluttered', 'navigation', 'interface', 'contrast', 'text', 'size', 'design', 'clutter', 'filter', 'search', 'contrast', 'greyed out', 'autocomplete'],
    'Payment Bugs': ['payment', 'pay', 'checkout', 'card', 'wallet', 'charge', 'double charge', 'transaction', 'billing', 'refund', 'bank', 'failed', 'error', 'bill', 'double billed', 'gateway', 'debited', 'apple pay', 'auth', 'debit'],
    'Customer Support': ['support', 'help', 'agent', 'chat', 'customer service', 'contact', 'representative', 'ticket', 'faq', 'response', 'chatbot', 'helpline', 'replied'],
    'Pricing': ['price', 'expensive', 'cost', 'fee', 'pricing', 'subscription', 'charge', 'expensive', 'money', 'membership', 'marked up', 'fees', 'rewards', 'cash back', 'value'],
    'Performance': ['slow', 'crash', 'freeze', 'loading', 'lag', 'battery', 'heat', 'network', 'connection', 'bug', 'drains', 'timeout', 'memory', 'lags']
};

// Theme Color Palette (HSL based for maximum vibrance)
const THEME_COLORS = {
    'Delivery Issues': { h: 25, s: 95, l: 50 },  // Orange
    'UI Problems': { h: 195, s: 95, l: 45 },      // Blue
    'Payment Bugs': { h: 350, s: 95, l: 55 },     // Red/Coral
    'Customer Support': { h: 150, s: 80, l: 42 },  // Emerald
    'Pricing': { h: 45, s: 95, l: 45 },           // Amber
    'Performance': { h: 275, s: 90, l: 60 }       // Purple
};

// Abbreviated names for chart x-axis labels
const THEME_SHORT_NAMES = {
    'Delivery Issues': 'Delivery',
    'UI Problems': 'UI/UX',
    'Payment Bugs': 'Payment',
    'Customer Support': 'Support',
    'Pricing': 'Pricing',
    'Performance': 'Speed'
};

// Local Feature Fix Map
const FIX_SUGGESTIONS = {
    'Delivery Issues': {
        title: 'Smart Dispatch & Rider Route Optimization',
        body: 'Implement a predictive dispatch algorithm that batches orders and optimizes rider routing, decreasing average transit times. Couple this with insulated, temperature-controlled delivery cases.'
    },
    'UI Problems': {
        title: 'Sleek Checkout UI & User Testing Program',
        body: 'Redesign the checkout flow to group promo codes, tip sliders, and address details into collapsible sections. Conduct extensive usability testing to eliminate visual clutter.'
    },
    'Payment Bugs': {
        title: 'Multi-Gateway Smart Payment Routing & Safe Retry',
        body: 'Integrate a secondary payment gateway fallback that automatically routes failed transactions. Build a safe double-charge prevention mechanism to auto-refund pending duplicates.'
    },
    'Customer Support': {
        title: 'Instant Refund Dispatcher & Smart Live Chat Routing',
        body: 'Introduce an automated in-app resolution flow for common issues (missing items, damaged orders) allowing instant self-service refunds. Route complex tickets directly to senior agents.'
    },
    'Pricing': {
        title: 'Dynamic Fee Tiers & Value-Saving Subscription',
        body: 'Implement dynamic fees that lower costs during off-peak times. Introduce a unified customer loyalty program that offsets delivery and service fees with cumulative points.'
    },
    'Performance': {
        title: 'Network Cache Optimization & App Memory Cleanup',
        body: 'Profile and eliminate memory leaks causing background battery drain. Optimize asset caching (restaurant images, maps) and implement offline-first loading strategies.'
    }
};

// Local Roadmap Template Map
const ROADMAP_TEMPLATES = {
    'Delivery Issues': {
        title: 'Logistics Optimization & Route Engine',
        desc: 'Build a next-gen rider routing engine using historical traffic patterns and automated batching to decrease average delivery times by 20%.'
    },
    'UI Problems': {
        title: 'Simplified Interface & Navigation Redesign',
        desc: 'Redesign the primary checkout and booking screens, removing clutter, increasing accessibility contrast, and shortening the conversion funnel.'
    },
    'Payment Bugs': {
        title: 'Smart Payment Retry & Charge Safeguards',
        desc: 'Deploy a multi-gateway routing layer and transaction-locking token system to eliminate transaction failures and double-billing bugs.'
    },
    'Customer Support': {
        title: 'Self-Service Issue Resolution System',
        desc: 'Create an automated in-app ticket resolution widget allowing users to request instant credits/refunds for simple orders without waiting on agents.'
    },
    'Pricing': {
        title: 'Dynamic Fee Models & Loyalty Benefits',
        desc: 'Redesign the fee structures for peak vs. off-peak hours and create a subscription bundle that waives service charges for high-frequency users.'
    },
    'Performance': {
        title: 'Core App Speed & Efficiency Upgrades',
        desc: 'Refactor app rendering routines, clean up image loading caches, and resolve background threads to reduce startup time and stop battery drain.'
    }
};

// App State
let appState = {
    appName: 'FoodDash',
    reviewsList: [],
    analysisResult: null,
    apiKey: localStorage.getItem('gemini_api_key') || '',
    activeTab: 'tab-dashboard',
    activeFilter: 'all'
};

// DOM Elements
const appNameInput = document.getElementById('app-name');
const demoDatasetSelect = document.getElementById('demo-dataset');
const reviewsTextArea = document.getElementById('reviews-input');
const reviewCountBadge = document.getElementById('review-count-badge');
const btnClear = document.getElementById('btn-clear');
const btnAnalyze = document.getElementById('btn-analyze');

const stateEmpty = document.getElementById('state-empty');
const stateLoading = document.getElementById('state-loading');
const stateResults = document.getElementById('state-results');

const loadingTitle = document.getElementById('loading-title');
const loadingDesc = document.getElementById('loading-desc');

const resAppName = document.getElementById('res-app-name');
const resTotalReviews = document.getElementById('res-total-reviews');
const resMode = document.getElementById('res-mode');

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

const themeChartWrapper = document.getElementById('theme-chart-svg-wrapper');
const themeLegendList = document.getElementById('theme-list-legend');
const painPointsList = document.getElementById('pain-points-list');
const roadmapItems = document.getElementById('roadmap-items');
const categorizedReviewsList = document.getElementById('categorized-reviews-list');
const feedThemeFilters = document.getElementById('feed-theme-filters');

const apiConfigBtn = document.getElementById('btn-api-config');
const apiStatusDot = document.getElementById('api-status-dot');
const apiModal = document.getElementById('api-modal');
const apiModalClose = document.getElementById('btn-close-modal');
const apiKeyInput = document.getElementById('api-key-input');
const apiSaveBtn = document.getElementById('btn-save-key');
const apiClearBtn = document.getElementById('btn-clear-key');

const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');

const btnLoadSample = document.getElementById('btn-load-sample');

// Initialize App
function init() {
    // Event Listeners
    demoDatasetSelect.addEventListener('change', handleDemoChange);
    reviewsTextArea.addEventListener('input', handleReviewsInput);
    btnClear.addEventListener('click', clearAllInputs);
    btnAnalyze.addEventListener('click', runAnalysis);
    
    // Tab controls
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Modal controls
    apiConfigBtn.addEventListener('click', openApiModal);
    apiModalClose.addEventListener('click', closeApiModal);
    apiSaveBtn.addEventListener('click', saveApiKey);
    apiClearBtn.addEventListener('click', clearApiKey);
    
    // Outside click to close modal
    apiModal.addEventListener('click', (e) => {
        if (e.target === apiModal) closeApiModal();
    });

    // Theme toggler
    themeToggleBtn.addEventListener('click', toggleTheme);

    // Empty state load helper
    btnLoadSample.addEventListener('click', () => {
        demoDatasetSelect.value = 'fooddash';
        handleDemoChange();
    });

    // Exporters
    const btnExportCsv = document.getElementById('btn-export-csv');
    const btnExportPdf = document.getElementById('btn-export-pdf');
    if (btnExportCsv) btnExportCsv.addEventListener('click', exportCSV);
    if (btnExportPdf) btnExportPdf.addEventListener('click', exportPDF);

    // Search input
    const feedSearchInput = document.getElementById('feed-search');
    if (feedSearchInput) {
        feedSearchInput.addEventListener('input', () => {
            renderFeedReviews();
        });
    }

    // Clear Filter button
    const btnClearFilter = document.getElementById('btn-clear-filter');
    if (btnClearFilter) {
        btnClearFilter.addEventListener('click', () => {
            appState.activeFilter = 'all';
            renderResults();
        });
    }

    // Initialize API inputs and UI status
    updateApiStatusUI();
    
    // Load initial reviews counter
    handleReviewsInput();

    // Auto-trigger analysis for FoodDash on start for quick user preview
    loadDataset('fooddash');
    runAnalysis();
}

// Theme toggling
function toggleTheme() {
    const isDark = document.body.classList.toggle('light-theme');
    document.body.classList.toggle('dark-theme', !isDark);
    
    if (isDark) {
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    } else {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    }
}

// API Key Handlers
function openApiModal() {
    apiKeyInput.value = appState.apiKey;
    apiModal.classList.remove('hidden');
}

function closeApiModal() {
    apiModal.classList.add('hidden');
}

function saveApiKey() {
    const key = apiKeyInput.value.trim();
    if (!key) {
        alert("Please enter a valid key or clear configuration.");
        return;
    }
    appState.apiKey = key;
    localStorage.setItem('gemini_api_key', key);
    updateApiStatusUI();
    closeApiModal();
}

function clearApiKey() {
    appState.apiKey = '';
    localStorage.removeItem('gemini_api_key');
    apiKeyInput.value = '';
    updateApiStatusUI();
    closeApiModal();
}

function updateApiStatusUI() {
    if (appState.apiKey) {
        apiStatusDot.className = "status-dot status-online";
        apiConfigBtn.classList.add('btn-primary-glow');
    } else {
        apiStatusDot.className = "status-dot status-offline";
        apiConfigBtn.classList.remove('btn-primary-glow');
    }
}

// Dataset management
function handleDemoChange() {
    const val = demoDatasetSelect.value;
    if (val === 'none') {
        clearAllInputs();
    } else {
        loadDataset(val);
    }
}

function loadDataset(key) {
    const data = MOCK_DATASETS[key];
    if (data) {
        appNameInput.value = data.name;
        reviewsTextArea.value = data.reviews.join('\n');
        handleReviewsInput();
    }
}

function handleReviewsInput() {
    const lines = getReviewsFromInput();
    reviewCountBadge.innerText = `${lines.length} review${lines.length === 1 ? '' : 's'}`;
}

function getReviewsFromInput() {
    return reviewsTextArea.value
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);
}

function clearAllInputs() {
    appNameInput.value = '';
    demoDatasetSelect.value = 'none';
    reviewsTextArea.value = '';
    reviewCountBadge.innerText = '0 reviews';
    
    stateResults.classList.add('hidden');
    stateLoading.classList.add('hidden');
    stateEmpty.classList.remove('hidden');
}

function switchTab(tabId) {
    appState.activeTab = tabId;
    tabButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    tabContents.forEach(content => {
        content.classList.toggle('active', content.id === tabId);
    });

    // Automatically move/scroll to that section
    const activeContent = document.getElementById(tabId);
    if (activeContent) {
        const container = document.querySelector('.dashboard-results');
        if (container) {
            container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        const panelRight = document.querySelector('.panel-right');
        if (panelRight) {
            panelRight.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
}

// Local Sentiment Analyzer
function analyzeSentimentLocally(reviews) {
    let pos = 0, neu = 0, neg = 0;
    const positiveWords = ['love', 'great', 'fast', 'good', 'awesome', 'perfect', 'helpful', 'happy', 'best', 'smooth', 'easy', 'convenient', 'fine'];
    const negativeWords = ['slow', 'crash', 'freeze', 'loading', 'lag', 'battery', 'heat', 'bug', 'late', 'cold', 'delay', 'failed', 'error', 'bill', 'charge', 'expensive', 'fee', 'pricing', 'money', 'useless', 'terrible', 'spilled', 'broken', 'waste', 'complaint', 'delay', 'mark up', 'wasting'];
    
    reviews.forEach(review => {
        const lowerText = review.toLowerCase();
        let pMatches = 0, nMatches = 0;
        
        positiveWords.forEach(w => { if (lowerText.includes(w)) pMatches++; });
        negativeWords.forEach(w => { if (lowerText.includes(w)) nMatches++; });
        
        if (pMatches > nMatches) pos++;
        else if (nMatches > pMatches) neg++;
        else neu++;
    });
    
    return { positive: pos, neutral: neu, negative: neg };
}

// Local Categorizer Engine
function analyzeLocally(appName, reviews) {
    const themeCounts = {};
    const reviewsWithTheme = [];
    
    // Initialize counts
    Object.keys(THEME_KEYWORDS).forEach(theme => {
        themeCounts[theme] = 0;
    });

    reviews.forEach((review, index) => {
        let bestTheme = 'UI Problems'; // default fallback
        let maxMatches = 0;
        const lowerText = review.toLowerCase();
        
        for (const [theme, keywords] of Object.entries(THEME_KEYWORDS)) {
            let matches = 0;
            keywords.forEach(kw => {
                if (lowerText.includes(kw)) {
                    matches++;
                }
            });
            if (matches > maxMatches) {
                maxMatches = matches;
                bestTheme = theme;
            }
        }
        
        // Secondary keyword rules fallback if zero matches
        if (maxMatches === 0) {
            if (lowerText.includes('slow') || lowerText.includes('crash') || lowerText.includes('lag') || lowerText.includes('freeze')) {
                bestTheme = 'Performance';
            } else if (lowerText.includes('delivery') || lowerText.includes('shipping') || lowerText.includes('rider')) {
                bestTheme = 'Delivery Issues';
            } else if (lowerText.includes('payment') || lowerText.includes('card') || lowerText.includes('refund')) {
                bestTheme = 'Payment Bugs';
            } else if (lowerText.includes('support') || lowerText.includes('chat') || lowerText.includes('agent')) {
                bestTheme = 'Customer Support';
            } else if (lowerText.includes('price') || lowerText.includes('fee') || lowerText.includes('cost')) {
                bestTheme = 'Pricing';
            }
        }

        themeCounts[bestTheme] = (themeCounts[bestTheme] || 0) + 1;
        reviewsWithTheme.push({
            id: index + 1,
            text: review,
            theme: bestTheme
        });
    });

    // Identify pain points (sort by count)
    const sortedThemes = Object.entries(themeCounts)
        .map(([theme, count]) => ({ theme, count }))
        .filter(item => item.count > 0)
        .sort((a, b) => b.count - a.count);

    // Get Top 5
    const topThemes = sortedThemes.slice(0, 5);
    const painPoints = topThemes.map((item, idx) => {
        const suggestion = FIX_SUGGESTIONS[item.theme] || { title: 'General UX Revamp', body: 'Analyze and redesign features associated with feedback themes.' };
        return {
            rank: idx + 1,
            theme: item.theme,
            count: item.count,
            title: `High frequency of issues regarding ${item.theme.toLowerCase()}`,
            description: `A total of ${item.count} users reported explicit difficulties regarding ${item.theme.toLowerCase()} features, causing friction during basic app flows.`,
            suggestedFix: suggestion
        };
    });

    // Build Roadmap (prioritized list)
    const roadmap = topThemes.map((item, idx) => {
        const template = ROADMAP_TEMPLATES[item.theme] || { title: `${item.theme} Optimization`, desc: `Conduct optimization and feature deployment for ${item.theme.toLowerCase()}.` };
        const priorities = ['P0', 'P1', 'P2', 'P3', 'P4'];
        
        let reason = '';
        if (idx === 0) {
            reason = `This is the #1 core driver of user friction, representing ${Math.round((item.count / reviews.length) * 100)}% of all user complaints. Resolving this issue immediately relieves customer drop-off and improves App Store ratings.`;
        } else if (idx === 1) {
            reason = `Accounting for ${Math.round((item.count / reviews.length) * 100)}% of negative feedback, this is our second-tier critical bottleneck. Implementing this after the P0 release creates a robust, multi-phase reliability plan.`;
        } else if (idx === 2) {
            reason = `Affecting ${Math.round((item.count / reviews.length) * 100)}% of our sample, this P2 project cleans up tertiary friction and solidifies the product's market stability.`;
        } else if (idx === 3) {
            reason = `Accounting for ${Math.round((item.count / reviews.length) * 100)}% of complaints, this P3 project optimizes secondary workflows and secures user conversion.`;
        } else {
            reason = `Impacting ${Math.round((item.count / reviews.length) * 100)}% of complaints, this P4 project addresses minor features, completing our foundational user satisfaction backlog.`;
        }

        return {
            priority: priorities[idx],
            theme: item.theme,
            title: template.title,
            desc: template.desc,
            reason: reason
        };
    });

    const sentiment = analyzeSentimentLocally(reviews);

    return {
        themeCounts,
        reviews: reviewsWithTheme,
        painPoints,
        roadmap,
        sentiment
    };
}

// Call Google Gemini API Content Generator
async function analyzeWithAI(appName, reviewsText, apiKey) {
    const prompt = `
You are an expert Product Manager and Data Analyst. Analyze the following user reviews for the app named "${appName}".
Perform these analytical tasks:
1. Categorize ALL reviews into standard themes (e.g. "Delivery Issues", "UI Problems", "Payment Bugs", "Customer Support", "Pricing", "Performance", or "Other"). Ensure every review is assigned exactly one theme.
2. Count how many reviews mention each theme.
3. Identify the top 5 pain points users are experiencing based on the feedback.
4. For each pain point, suggest one concrete, actionable product feature or fix that would solve it.
5. Provide a prioritized list (P0, P1, P2, P3, P4) of what to build first and why.
6. Provide an aggregate sentiment analysis count breakdown (positive, neutral, negative reviews).

You MUST respond strictly with a valid JSON block and nothing else. Do not wrap in markdown quotes. The JSON must perfectly match this schema structure:
{
  "themeCounts": {
    "Theme Name": 12,
    "Another Theme": 5
  },
  "sentiment": {
    "positive": 10,
    "neutral": 5,
    "negative": 10
  },
  "reviews": [
    { "id": 1, "text": "Raw review text...", "theme": "Theme Name" }
  ],
  "painPoints": [
    {
      "rank": 1,
      "theme": "Theme Name",
      "count": 12,
      "title": "Clear concise title of pain point",
      "description": "Elaborate on what users are experiencing specifically",
      "suggestedFix": {
        "title": "Name of proposed feature/fix",
        "body": "Detail description of how this solves the pain point"
      }
    }
  ],
  "roadmap": [
    {
      "priority": "P0",
      "theme": "Theme Name",
      "title": "Actionable product project name",
      "desc": "Summary of the feature roadmap scope",
      "reason": "Clear PM justification on why this is built at this rank, quoting metrics or pain impact"
    }
  ]
}

Reviews to analyze (one per line):
${reviewsText}
`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        { text: prompt }
                    ]
                }
            ],
            generationConfig: {
                responseMimeType: "application/json"
            }
        })
    });

    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error?.message || "Failed to contact Gemini API");
    }

    const data = await response.json();
    const rawText = data.candidates[0].content.parts[0].text;
    
    return JSON.parse(rawText);
}

// Controller logic for analysis flow
async function runAnalysis() {
    const appName = appNameInput.value.trim();
    const reviews = getReviewsFromInput();

    if (!appName) {
        alert("Please enter an App Name.");
        return;
    }
    if (reviews.length < 2) {
        alert("Please enter at least 2 reviews to analyze.");
        return;
    }

    // Toggle Loading UI
    stateEmpty.classList.add('hidden');
    stateResults.classList.add('hidden');
    stateLoading.classList.remove('hidden');
    btnAnalyze.disabled = true;
    btnAnalyze.querySelector('.btn-text').innerText = 'Analyzing...';
    btnAnalyze.querySelector('.btn-spinner').classList.remove('hidden');

    try {
        if (appState.apiKey) {
            loadingTitle.innerText = "Analyzing with Gemini AI...";
            loadingDesc.innerText = "Consulting Google's LLM to generate professional PM insights.";
            
            const reviewsText = reviews.join('\n');
            const result = await analyzeWithAI(appName, reviewsText, appState.apiKey);
            
            appState.analysisResult = result;
            appState.appName = appName;
            appState.reviewsList = result.reviews;
            
            resMode.className = "stat-value mode-badge ai-mode";
            resMode.innerText = "Gemini AI";
        } else {
            loadingTitle.innerText = "Categorizing Feedback...";
            loadingDesc.innerText = "Running local heuristic keywords classification.";
            
            await new Promise(resolve => setTimeout(resolve, 800));

            const result = analyzeLocally(appName, reviews);
            appState.analysisResult = result;
            appState.appName = appName;
            appState.reviewsList = result.reviews;
            
            resMode.className = "stat-value mode-badge local-mode";
            resMode.innerText = "Local Heuristics";
        }

        renderResults();
        
        stateLoading.classList.add('hidden');
        stateResults.classList.remove('hidden');
        switchTab('tab-dashboard');

    } catch (err) {
        console.error(err);
        alert(`Analysis Error: ${err.message}\n\nFalling back to Local Heuristics analysis.`);
        
        const result = analyzeLocally(appName, reviews);
        appState.analysisResult = result;
        appState.appName = appName;
        appState.reviewsList = result.reviews;
        resMode.className = "stat-value mode-badge local-mode";
        resMode.innerText = "Local Fallback";
        
        renderResults();
        stateLoading.classList.add('hidden');
        stateResults.classList.remove('hidden');
        switchTab('tab-dashboard');
    } finally {
        btnAnalyze.disabled = false;
        btnAnalyze.querySelector('.btn-text').innerText = 'Analyze Feedback';
        btnAnalyze.querySelector('.btn-spinner').classList.add('hidden');
    }
}

// Rendering UI widgets
// Rendering UI widgets
function renderResults() {
    const data = appState.analysisResult;
    
    resAppName.innerText = appState.appName;
    resTotalReviews.innerText = data.reviews.length;

    const activeFilter = appState.activeFilter;
    
    // Update global filter banner visibility & text
    const filterBanner = document.getElementById('global-filter-banner');
    const filterBannerText = document.getElementById('filter-banner-text');
    if (filterBanner && filterBannerText) {
        if (activeFilter !== 'all') {
            filterBannerText.innerText = activeFilter;
            filterBanner.classList.remove('hidden');
        } else {
            filterBanner.classList.add('hidden');
        }
    }

    // Render Sentiment breakdown (dynamically filter if activeFilter is set)
    if (data.sentiment) {
        let displaySentiment = data.sentiment;
        if (activeFilter !== 'all') {
            const filteredReviews = data.reviews.filter(r => r.theme === activeFilter);
            const filteredTexts = filteredReviews.map(r => r.text);
            displaySentiment = analyzeSentimentLocally(filteredTexts);
        }
        renderSentiment(displaySentiment);
    }

    // Chart Rendering
    renderSvgChart(data.themeCounts);

    // Legend Lists
    renderLegend(data.themeCounts);

    // Pain Points (dynamically filtered)
    const displayPainPoints = activeFilter === 'all'
        ? data.painPoints
        : data.painPoints.filter(p => p.theme === activeFilter);
    renderPainPoints(displayPainPoints);

    // Roadmap (dynamically filtered)
    const displayRoadmap = activeFilter === 'all'
        ? data.roadmap
        : data.roadmap.filter(item => item.theme === activeFilter);
    renderRoadmap(displayRoadmap);

    // Categorized Feed
    renderFeedFilters(data.themeCounts);
    renderFeedReviews();

    // Hook up clickable tags/cards
    setupClickableThemeCards();
}

function setupClickableThemeCards() {
    document.querySelectorAll('.clickable-theme-card').forEach(card => {
        card.addEventListener('click', () => {
            const theme = card.getAttribute('data-theme');
            if (theme) {
                // If they click the already active filter, clear it. Otherwise, set it!
                appState.activeFilter = (appState.activeFilter === theme) ? 'all' : theme;
                renderResults();
            }
        });
    });
}

function renderSentiment(sentiment) {
    const total = sentiment.positive + sentiment.neutral + sentiment.negative;
    const pPct = total > 0 ? Math.round((sentiment.positive / total) * 100) : 0;
    const nPct = total > 0 ? Math.round((sentiment.neutral / total) * 100) : 0;
    const negPct = total > 0 ? 100 - pPct - nPct : 0;
    
    const bar = document.getElementById('sentiment-bar');
    const legend = document.getElementById('sentiment-legend');
    
    if (bar && legend) {
        bar.innerHTML = `
            <div class="sentiment-segment segment-pos" style="width: ${pPct}%" title="Positive: ${sentiment.positive} reviews (${pPct}%)"></div>
            <div class="sentiment-segment segment-neu" style="width: ${nPct}%" title="Neutral: ${sentiment.neutral} reviews (${nPct}%)"></div>
            <div class="sentiment-segment segment-neg" style="width: ${negPct}%" title="Negative: ${sentiment.negative} reviews (${negPct}%)"></div>
        `;
        
        legend.innerHTML = `
            <span class="legend-pill pill-pos">Pos: <strong>${sentiment.positive}</strong></span>
            <span class="legend-pill pill-neu">Neu: <strong>${sentiment.neutral}</strong></span>
            <span class="legend-pill pill-neg">Neg: <strong>${sentiment.negative}</strong></span>
        `;
    }
}

function renderSvgChart(themeCounts) {
    const entries = Object.entries(themeCounts).filter(([_, count]) => count > 0);
    
    if (entries.length === 0) {
        themeChartWrapper.innerHTML = `<p class="field-desc" style="text-align:center;">No data to chart</p>`;
        return;
    }

    const width = 360;
    const height = 200;
    const paddingLeft = 35;
    const paddingRight = 15;
    const paddingTop = 25;
    const paddingBottom = 40;
    
    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;
    
    const maxVal = Math.max(...entries.map(([_, count]) => count));
    const stepY = maxVal > 5 ? Math.ceil(maxVal / 5) : 1;
    const maxValGrid = stepY * 5;
    
    const barWidth = Math.min(30, (chartWidth / entries.length) * 0.6);
    const spacing = (chartWidth - (barWidth * entries.length)) / (entries.length + 1);

    const activeFilter = appState.activeFilter;
    const isAnyFiltered = activeFilter !== 'all';

    let defsSvg = '<defs>';
    let barsSvg = '';
    let gridLinesSvg = '';
    let axesSvg = '';
    let labelsSvg = '';

    // Create dynamic linear gradients for themed bars
    entries.forEach(([theme]) => {
        const colorObj = THEME_COLORS[theme] || { h: 200, s: 80, l: 50 };
        const id = theme.replace(/\s+/g, '-').toLowerCase();
        defsSvg += `
            <linearGradient id="grad-${id}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="hsl(${colorObj.h}, ${colorObj.s}%, ${colorObj.l + 5}%)" />
                <stop offset="100%" stop-color="hsl(${colorObj.h}, ${colorObj.s}%, ${colorObj.l - 12}%)" />
            </linearGradient>
        `;
    });
    defsSvg += '</defs>';

    // Draw horizontal grid lines
    for (let i = 0; i <= 5; i++) {
        const val = i * stepY;
        if (val > maxValGrid) break;
        
        const y = paddingTop + chartHeight - (val / maxValGrid) * chartHeight;
        
        gridLinesSvg += `<line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" stroke="var(--border-color)" stroke-dasharray="3,3" stroke-width="1"/>`;
        gridLinesSvg += `<text x="${paddingLeft - 8}" y="${y + 4}" fill="var(--text-muted)" font-size="9" text-anchor="end">${val}</text>`;
    }

    // Draw bars & x-axis labels
    entries.forEach(([theme, count], idx) => {
        const barHeight = (count / maxValGrid) * chartHeight;
        const x = paddingLeft + spacing + idx * (barWidth + spacing);
        const y = paddingTop + chartHeight - barHeight;
        
        const colorObj = THEME_COLORS[theme] || { h: 200, s: 80, l: 50 };
        
        const isActive = activeFilter === theme;
        const isDimmed = isAnyFiltered && !isActive;
        const barClass = isActive ? 'chart-bar active' : (isDimmed ? 'chart-bar dimmed' : 'chart-bar');
        const gradId = theme.replace(/\s+/g, '-').toLowerCase();

        barsSvg += `
            <g class="chart-bar-group">
                <rect 
                    class="${barClass}" 
                    x="${x}" 
                    y="${y}" 
                    width="${barWidth}" 
                    height="${barHeight}" 
                    rx="5" 
                    fill="url(#grad-${gradId})"
                    style="--bar-shadow-color: hsla(${colorObj.h}, ${colorObj.s}%, ${colorObj.l}%, 0.45);"
                    data-theme="${theme}"
                >
                    <title>${theme}: ${count} mentions</title>
                </rect>
                <text x="${x + barWidth/2}" y="${y - 6}" text-anchor="middle" font-weight="700" fill="var(--text-primary)" font-size="10" style="transition: opacity 0.3s; opacity: ${isDimmed ? 0.3 : 1}">${count}</text>
            </g>
        `;

        const shortName = THEME_SHORT_NAMES[theme] || theme;
        labelsSvg += `
            <text 
                x="${x + barWidth / 2}" 
                y="${paddingTop + chartHeight + 16}" 
                text-anchor="middle" 
                fill="${isActive ? 'var(--color-indigo)' : 'var(--text-secondary)'}" 
                font-size="9" 
                font-weight="${isActive ? '700' : '600'}"
                style="cursor: pointer; transition: all 0.3s; opacity: ${isDimmed ? 0.45 : 1}"
                class="chart-label-text"
                data-theme="${theme}"
            >
                ${shortName}
            </text>
        `;
    });

    axesSvg += `<line x1="${paddingLeft}" y1="${paddingTop + chartHeight}" x2="${width - paddingRight}" y2="${paddingTop + chartHeight}" stroke="var(--border-color)" stroke-width="1.5"/>`;

    const svgString = `
        <svg class="theme-chart-svg" width="100%" height="100%" viewBox="0 0 ${width} ${height}">
            ${defsSvg}
            ${gridLinesSvg}
            ${barsSvg}
            ${axesSvg}
            ${labelsSvg}
        </svg>
    `;
    
    themeChartWrapper.innerHTML = svgString;

    const clickableBars = themeChartWrapper.querySelectorAll('.chart-bar, .chart-label-text');
    clickableBars.forEach(el => {
        el.addEventListener('click', () => {
            const theme = el.dataset.theme;
            appState.activeFilter = (appState.activeFilter === theme) ? 'all' : theme;
            renderResults();
        });
    });
}

function renderLegend(themeCounts) {
    let legendHtml = '';
    const sorted = Object.entries(themeCounts)
        .filter(([_, count]) => count > 0)
        .sort((a, b) => b[1] - a[1]);

    const activeFilter = appState.activeFilter;
    const isAnyFiltered = activeFilter !== 'all';

    sorted.forEach(([theme, count]) => {
        const colorObj = THEME_COLORS[theme] || { h: 200, s: 80, l: 50 };
        const colorStr = `hsl(${colorObj.h}, ${colorObj.s}%, ${colorObj.l}%)`;
        
        const isActive = activeFilter === theme;
        const legendClass = isActive ? 'legend-item active' : (isAnyFiltered ? 'legend-item dimmed' : 'legend-item');

        legendHtml += `
            <div class="${legendClass}" data-theme="${theme}">
                <div class="legend-color-label">
                    <span class="legend-color-dot" style="background-color: ${colorStr};"></span>
                    <span>${theme}</span>
                </div>
                <span class="legend-value-pill">${count}</span>
            </div>
        `;
    });

    themeLegendList.innerHTML = legendHtml;

    themeLegendList.querySelectorAll('.legend-item').forEach(item => {
        item.addEventListener('click', () => {
            const theme = item.dataset.theme;
            appState.activeFilter = (appState.activeFilter === theme) ? 'all' : theme;
            renderResults();
        });
    });
}

function renderPainPoints(painPoints) {
    let painHtml = '';
    
    if (!painPoints || painPoints.length === 0) {
        painPointsList.innerHTML = '<p class="field-desc">No pain points identified.</p>';
        return;
    }

    painPoints.forEach(p => {
        painHtml += `
            <div class="pain-point-item clickable-theme-card" data-theme="${p.theme}">
                <div class="pain-point-header">
                    <div class="pain-point-title">${p.title}</div>
                    <span class="pain-point-rank">${p.rank}</span>
                </div>
                <p class="pain-point-desc">${p.description}</p>
                <div class="suggested-fix">
                    <div class="suggested-fix-title">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        <span>Proposed Solution: ${p.suggestedFix.title}</span>
                    </div>
                    <div class="suggested-fix-body">${p.suggestedFix.body}</div>
                </div>
            </div>
        `;
    });

    painPointsList.innerHTML = painHtml;
}

function renderRoadmap(roadmap) {
    let roadmapHtml = '';
    
    if (!roadmap || roadmap.length === 0) {
        roadmapItems.innerHTML = '<p class="field-desc">No roadmap projects generated.</p>';
        return;
    }

    roadmap.forEach(item => {
        let pClass = 'priority-p2';
        if (item.priority === 'P0') pClass = 'priority-p0';
        else if (item.priority === 'P1') pClass = 'priority-p1';
        else if (item.priority === 'P3' || item.priority === 'P4') pClass = 'priority-p2'; // fallback or similar

        roadmapHtml += `
            <div class="roadmap-step">
                <span class="roadmap-marker"></span>
                <div class="roadmap-item-card clickable-theme-card" data-theme="${item.theme}">
                    <div class="roadmap-meta">
                        <span class="roadmap-priority ${pClass}">${item.priority} - ${item.priority === 'P0' ? 'Build First' : item.priority === 'P1' ? 'Build Next' : 'Build Later'}</span>
                        <span class="roadmap-metric">${item.theme} Focus</span>
                    </div>
                    <h4 class="roadmap-title">${item.title}</h4>
                    <p class="roadmap-desc">${item.desc}</p>
                    <div class="roadmap-reason">
                        <div class="roadmap-reason-title">PM Reasoning (Why Build This)</div>
                        <div>${item.reason}</div>
                    </div>
                </div>
            </div>
        `;
    });

    roadmapItems.innerHTML = roadmapHtml;
}

function renderFeedFilters(themeCounts) {
    let filtersHtml = `<button class="filter-btn active" data-theme="all">All Reviews</button>`;
    
    const activeThemes = Object.entries(themeCounts)
        .filter(([_, count]) => count > 0)
        .sort((a, b) => b[1] - a[1]);

    activeThemes.forEach(([theme, count]) => {
        filtersHtml += `<button class="filter-btn" data-theme="${theme}">${theme} (${count})</button>`;
    });

    feedThemeFilters.innerHTML = filtersHtml;

    const buttons = feedThemeFilters.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            appState.activeFilter = btn.dataset.theme;
            renderFeedReviews();
        });
    });
}

function renderFeedReviews() {
    const list = appState.reviewsList;
    const filter = appState.activeFilter;
    const searchInput = document.getElementById('feed-search');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    
    const buttons = feedThemeFilters.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === filter);
    });

    let reviewsHtml = '';
    
    // Filter by theme
    let filtered = filter === 'all' ? list : list.filter(item => item.theme === filter);
    
    // Filter by search text
    if (query) {
        filtered = filtered.filter(item => item.text.toLowerCase().includes(query));
    }

    if (filtered.length === 0) {
        categorizedReviewsList.innerHTML = '<p class="field-desc" style="padding: 1rem; text-align: center;">No reviews matching filters.</p>';
        return;
    }

    filtered.forEach(item => {
        const colorObj = THEME_COLORS[item.theme] || { h: 200, s: 80, l: 50 };
        const colorStr = `hsl(${colorObj.h}, ${colorObj.s}%, ${colorObj.l}%)`;
        const colorBg = `hsla(${colorObj.h}, ${colorObj.s}%, ${colorObj.l}%, 0.12)`;

        reviewsHtml += `
            <div class="feed-item">
                <div class="feed-item-header">
                    <span class="feed-review-id">Feedback ID #${item.id}</span>
                    <span class="feed-tag" style="background-color: ${colorBg}; color: ${colorStr}; border: 1px solid hsla(${colorObj.h}, ${colorObj.s}%, ${colorObj.l}%, 0.2)">${item.theme}</span>
                </div>
                <p class="feed-text">"${item.text}"</p>
            </div>
        `;
    });

    categorizedReviewsList.innerHTML = reviewsHtml;
}

// PDF Export
function exportPDF() {
    window.print();
}

// CSV Export
function exportCSV() {
    const data = appState.analysisResult;
    if (!data || !data.reviews) return;
    
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Feedback ID,Review Text,Assigned Theme\n";
    
    data.reviews.forEach(r => {
        const safeText = r.text.replace(/"/g, '""');
        csvContent += `${r.id},"${safeText}",${r.theme}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${appState.appName}_feedback_analysis.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Auto-run on load
window.addEventListener('DOMContentLoaded', init);
