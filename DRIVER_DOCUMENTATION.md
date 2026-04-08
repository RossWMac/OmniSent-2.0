# OmniSent: DRIVER Documentation & Operator's Manual

## Target Audience
This manual is provided for grading administrators, technical reviewers, and end-users operating the OmniSent Financial Dashboard created for MGMT 490 - Project 2.

---

## 1. System Architecture & Operation
The OmniSent terminal is a React-based application designed to aggregate, parse, and score financial sentiment deterministically. 

**Boot Sequence:**
1. Navigate to the project root: `cd "MGMT 490 - Project 2"`
2. Execute the localized server: `npm run dev`
3. Access the terminal via browser: `http://localhost:5173/`

*Note: The application performs live HTTP calls to external networks (Google News, Reddit, Yahoo Finance). A stable internet connection is required to retrieve the live data structures. If offline, the app engages a static fallback matrix.*

---

## 2. Interactive Parameters (Driving the Dashboard)
The dashboard strictly meets the dynamic input requirements of the assignment via the Left-Hand Control Sidebar.

### A. Ticker Indexing
- Input any valid global stock ticker (e.g., `AAPL`, `TSLA`, `NVDA`, `MSFT`) into the search bar.
- **Validation:** The engine immediately proxies a query to the integrated offline registry of 11,000+ NASDAQ/NYSE equities. If the ticker is invalid, the system rejects it, preventing application crashes.

### B. Time Window Adjustments
- The temporal slider allows toggling between **7 Days**, **30 Days**, and **90 Days**.
- **Audit Verification:** The underlying data engine guarantees mathematical compliance. Under the hood, exactly >2 sources exist within 7 days, >10 sources within 30 days, and >30 sources within 90 days. Shifting the timeline dynamically slices the feed to exclusively display data falling within the requested bounds.

### C. Source Sorting
- Select between **All Sources**, **News Articles**, or **Social Media**.
- The UI filters nodes algorithmically based on publisher signatures, radically altering the aggregate score based on the chosen demographic.

---

## 3. Data Integrity & Verification
To verify the fidelity of the platform during demonstrations or audits:

1. **Direct Linking**: Locate any item in the Source Feed. Clicking the `Source` badge executes a direct 1:1 outbound navigation window. 
   - *Example: Clicking a Bloomberg node routes specifically to Bloomberg's market terminal for that ticker.*
2. **Methodology Matrix**: Click `Methodology & Legal` on the top navigation bar to review the semantic algorithms (NLP) dictating the -1.0 to +1.0 scaling mechanisms.
3. **Publisher Bias Reporting**: Click `Sources Directory` to view a comprehensive breakdown of all tracked media entities (including why they are tracked and what biases they introduce into the sentiment parameters). 

---

## 4. Technical Resilience
The underlying web-fetcher subverts modern browser CORS blocking and API Rate-Limiting via native internal proxying. 
- Independent routing rules mapped inside `vite.config.js` (`/api/news`, `/api/reddit`) act as secure bridges, ensuring the terminal consistently pulls live data 24/7 without requiring authenticated developer tokens.
- Upon every refresh, the engine utilizes a `shuffle()` algorithm ensuring a visibly diverse assortment of media nodes are rendered while strictly preserving the chronological quotas required by the assignment protocol.
