# Crypto Vault - Complete Project Architecture & Technical Breakdown

This document provides a highly detailed, comprehensive overview of the **Crypto_Vault** project, outlining its purpose, technology stack, directory structure, module breakdown, API integrations, and core functionalities.

---

## 1. Project Overview

**CryptoRisk AI (Crypto Vault)** is a modern, AI-augmented blockchain risk analysis platform. Its primary goal is to assess the safety and reputation of cryptocurrency wallet addresses by examining their transaction history, asset exposures, and behavioral patterns.

### Key Features:
- **Wallet Safety Checker**: Identifies if a wallet has interacted with known malicious or blacklisted contracts/addresses.
- **Transaction History Analyzer**: Evaluates the frequency, volume, and age of wallet transactions to establish behavioral risk.
- **Asset Exposure Analyzer**: Breaks down the token portfolio of a wallet and evaluates the risk associated with its holdings.
- **Risk Scoring System**: Aggregates safety checks, asset exposure, and transaction behavior to provide an overall 0-100 risk score and visually categorizes risk levels.
- **Interactive Visualizations**: Includes timeline charts, 2D force-directed network graphs representing wallet interactions, and dynamic dashboard cards.
- **AI Chatbot Assistant**: Integrates an AI security assistant ("CryptoGuardAI") to help users navigate and interpret blockchain data.

### Tech Stack:
- **Frontend**: React (Vite), TailwindCSS, Framer Motion (for animations), Recharts & React-Force-Graph-2D (for visualizations), Lucide-React (for icons).
- **Backend**: Node.js, Express.js.
- **Data Providers**: Alchemy API (for token balances and transaction transfers) and Etherscan API (for account statistics).

---

## 2. Directory Structure Breakdown

The repository is modularly split into a `client` (frontend) and `server` (backend) monorepo-style structure.

### Root Directory 
- **`/client`**: The React Single Page Application (SPA).
- **`/server`**: The Node.js REST API layer.
- **`/crypto-risk-platform`**: An auxiliary or historical submodule directory mirroring aspects of the main platform.
- **`.env`**: The environment variables file containing sensitive API keys (`ALCHEMY_API_KEY`, `ETHERSCAN_API_KEY`, and potentially server `PORT`).
- **`README.md`**: Contains setup instructions and repository meta-information.

---

## 3. Frontend Architecture (`/client`)

The frontend is a Vite-powered React application with a strong emphasis on modern, dark-themed UI aesthetics and interactive component design.

### `client/public/`
Hosts static application assets, branding SVGs, and the root `index.html` structure.

### `client/src/`
The core of the frontend execution logic.

#### `App.jsx`
The central routing and layout management component. It controls state for:
- Navigation tabs (`home`, `analyzer`, `dashboard`, `transaction-analyzer`, `reports`).
- Wallet connection status and address handling.
- Toggling the global AI Security Assistant (`CryptoGuardAI`).

#### `pages/`
High-level view containers.
- **`LandingPage.jsx`**: The marketing and introductory page displaying platform features and a CTA to analyze a wallet.
- **`WalletAnalyzer.jsx`**: The primary interaction page allowing users to input a wallet address and view high-level reputation cards before diving into deep dashboards.
- **`Dashboard.jsx`**: A comprehensive view that aggregates all risk metric sub-components into a unified control center for a specific wallet context.

#### `components/`
Highly modular UI pieces categorized by feature.

- **`analyzer/`**: 
  - `WalletInput.jsx`: Form component for capturing wallet addresses.
  - `WalletReputationCard.jsx`: Displays the top-level 0-100 reputation/risk score.
  - `RiskTimelineChart.jsx`: Utilizes Recharts to show how a wallet's risk has trended over recent weeks.

- **`dashboard/`**: The core data displays.
  - `DashboardResults.jsx`: Aggregates the dashboard view.
  - `AssetExposure.jsx`: Visualizes token holdings, color-coded by their apparent risk level.
  - `WalletSafety.jsx`: Highlights interaction warnings or safe statuses based on backend heuristics.
  - `TransactionHistoryAnalyzer.jsx`: Details transaction volume and flags abnormal activity.
  - **`WalletNetworkGraph.jsx`**: A highly interactive, physics-based 2D force graph mapping the address's connections, using `react-force-graph-2d`.

- **`charts/`**: Reusable generic charting components.
- **`chatbot/`**: Contains `CryptoGuardAI.jsx` and related components providing situational help and data interpretation.
- **`layout/`**: Structural elements such as headers, navigation bars, and footers.
- **`modals/`**: Accessible popups overlaying the UI, primarily `WalletModal.jsx` for simulated wallet connections.
- **`reports/`**: Views for generating, showing, or downloading aggregated risk reports.

#### `services/`
Handles frontend-to-backend communication.
- `apiService.js` (or similar): Uses `fetch` or `axios` to trigger the `/api/risk/analyze` endpoint on the backend.

#### `utils/`
Contains shared helper logic, formatters, and mocked data generators used dynamically across components to ensure consistent formatting. 

---

## 4. Backend Architecture (`/server`)

The backend functions as an aggregator and evaluator. It reaches out to blockchain node providers, parses the data, applies heuristic models, and returns a unified risk profile to the frontend.

#### `index.js`
The Express server entry point. Configures middleware (`cors`, `morgan`), sets up `/api/risk` routes, and exposes an `/api/health` check endpoint.

#### `routes/riskRoutes.js`
Defines the structure of the API. Currently exposes:
- `POST /analyze`: The main endpoint expecting a wallet `address` in the request body.

#### `controllers/riskController.js`
The core business logic orchestrator.
- **Demo Mode Bypassing**: Provides rich, instant dummy data if the address "demo" or "0xdemo..." is queried.
- **Parallel Data Fetching**: Triggers `alchemyService.getBalances`, `alchemyService.getTransactions`, and `etherscanService.getAccountStats` concurrently for speed.
- **Risk Calculators**: Contains heuristic functions:
  - `performSafetyCheck()`: Looks for zero-value ERC20 transfers (a common indicator of phishing/address poisoning attacks) and malicious flagged interactions.
  - `calculateAssetExposure()`: Maps actual token holdings and limits payload scope.
  - `analyzeTransactionBehavior()`: Assesses transaction frequency and volume.
  - `calculateTotalRiskScore()`: Normalizes the above three categories into a weighted 0-100 score.

#### `services/alchemyService.js`
A wrapper around the `@alchemy/alchemy-sdk`.
- `getBalances()`: Uses `getTokenBalances` to retrieve portfolio composition.
- `getTransactions()`: Uses `getAssetTransfers` pulling external, internal, and token (ERC20, ERC721, ERC1155) transfer history.

#### `services/etherscanService.js`
A wrapper around the standard Etherscan REST API via `axios`.
- `getAccountStats()`: Fetches standard paginated transaction list history, leveraging the `ETHERSCAN_API_KEY` to prevent rate-limiting.

---

## 5. Typical Data Flow

1. **User Action**: The user inputs an address (e.g., `0xabc...`) into `WalletAnalyzer.jsx` or triggers the demo via `handleAnalyze` in `App.jsx`.
2. **API Request**: The frontend `apiService` fires a POST request to `http://localhost:5000/api/risk/analyze`.
3. **Backend Processing**:
   - `riskController` validates the address.
   - If not in "demo" mode, it dispatches HTTP/WebSocket requests to Alchemy and Etherscan inside a `Promise.all`.
   - Data is aggregated, heuristics are mapped over the data to determine "flags", and a final JSON context block is curated.
4. **Rendering**:
   - The React frontend receives the payload.
   - The application transitions state into `dashboard` or analyzer results view.
   - The data context filters down into `DashboardResults.jsx`, mutating the `WalletReputationCard`, charting the `RiskTimelineChart`, and rendering the nodes within the `WalletNetworkGraph`.
