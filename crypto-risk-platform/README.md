# CryptoRisk Platform

A comprehensive blockchain assistant for security risk analysis and asset exposure.

## Project Structure

This project follows a separated frontend and backend architecture to ensure scalability and clean code management.

### [Client](./client) (React Frontend)
- **components**: Reusable UI elements for a consistent look and feel.
- **pages**: Top-level views like Dashboard, Risk Analysis, and Reports.
- **services**: API communication layers to fetch data from the backend.
- **hooks**: Custom React hooks for global state and side effects.
- **utils**: UI-specific helper functions (formatting, date logic).

### [Server](./server) (Node.js Backend)
- **controllers**: Handles HTTP requests and business logic flow.
- **routes**: Defines API endpoints and connects them to controllers.
- **risk-engine**: Core logic for analyzing blockchain data and calculating risk scores.
- **blockchain-services**: Specialized modules for interacting with Alchemy, Etherscan, and other APIs.
- **services**: Generic business services like database interactions.
- **utils**: Backend helper functions and shared constants.

## Tech Stack (Requested)
- **Frontend**: React (Vite), TailwindCSS, ShadCN UI, Recharts, Framer Motion.
- **Backend**: Node.js, Express.js.
- **Blockchain Data**: Alchemy API, Etherscan API.
