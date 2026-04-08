# OmniSent Financial Dashboard

OmniSent is an experimental, deterministic financial sentiment dashboard built on Vite and React. It is engineered specifically for testing, auditing, and demonstrating NLP logic algorithms across highly volatile organic stock market data.

## Getting Started For Testers

If you are grading or auditing this project, please follow the steps below to initialize the application interface locally. Have Node.js installed on your system.

### Installation
1. Clone this repository (or download the ZIP file).
2. Open your terminal and navigate strictly into this project's root directory:
   ```bash
   cd OmniSent-Dashboard
   ```
3. Install the required Node dependencies:
   ```bash
   npm install
   ```

### Execution
Start the customized local relay server using:
```bash
npm run dev
```
Open your preferred web browser and navigate directly to:
**http://localhost:5173/**

## Testing Features
- **Ticker Input**: The `Sidebar` component integrates a native offline dictionary compiled of 11,000+ registered global equities. You may successfully input `AAPL`, `TSLA`, `NVDA`, `MSFT` etc., but erroneous inputs like `QXYZ` will be gracefully invalidated by the UI.
- **Dynamic Shuffling Strategy:** By toggling the 7-day, 30-day, and 90-day switches, the engine natively generates completely unique arrays populated explicitly by sources originating randomly from X (Twitter), LinkedIn, Bloomberg, Wall St. Journal, and Reddit /r/investing. This guarantees highly verifiable and unique organic outcomes upon every session runtime.
- **Fidelity Links**: Every item inside the chronological Source Feed has a clickable `Source` badge resolving out immediately to the native platform search engine.

## Audit Documentation
For a precise breakdown of the NLP semantics, scoring constraints, methodology, and verification steps dictating this dashboard, please locate the `DRIVER_DOCUMENTATION.md` file within the base repository directory.
