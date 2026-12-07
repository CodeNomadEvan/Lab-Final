# Pharmacy Inventory and Sales (SE331 Lab Final)

## Requirements
- Node.js 18+
- MongoDB running locally or MongoDB Atlas
- npm

## Install and run
1. Extract ZIP-1, then ZIP-2, then ZIP-3 into the same empty folder.
2. In `server/`, run `npm install`.
3. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
4. Start backend: `npm run dev` (from `server/`).
5. In `client/`, run `npm install`, then `npm run dev`.
6. Open the Vite URL shown in the terminal.

## Seed
From `server/`: `npm run seed`. It creates an admin and sample pharmacist accounts.
Default admin: `admin@pharmacy.local` / `Admin123!`
Default pharmacist: `pharmacist@pharmacy.local` / `Pharma123!`
Change these credentials for any non-demo use.

## Team merge order
- Member 1 creates/pushes the shared skeleton on `main`.
- Members 2 and 3 branch from the same updated `main`.
- Merge PRs in order: Member 1 -> Member 2 -> Member 3.
- Do not independently edit files owned by another member.

## Important MongoDB note
The sale endpoint uses a MongoDB transaction so stock deductions and receipt creation succeed or fail together. MongoDB transactions require a replica set (including a single-node local replica set) or a supported Atlas deployment. If using local MongoDB, configure a single-node replica set before testing sales.

## Project folders
- `server/`: Express API, Mongoose models, routes and business logic
- `client/`: React application
- `docs/`: integration contract, API list and viva notes
