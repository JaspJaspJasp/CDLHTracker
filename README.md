# CDLHTracker
Full-stack event registration, volunteer hours ledger, and C4SR Excel reporting platform for SMU Civil Defence Lionhearters. Self-hosted with Vue, TypeScript, Node.js, PostgreSQL, Redis, and Docker.

## How to run it

### Requirements

In order to run this application, please install the following:
- Node.js (20 or newer)

### Clone the repository

On your working folder, clone the github repository.
```bash
git clone https://github.com/JaspJaspJasp/CDLHTracker.git
```

Additionally, use PNPM package manager for faster and efficient dependency installation. (Optional, can use NPM too)
```bash
npm install -g pnpm@latest
```

### Run the server
```bash
npm install -g pnpm@latest
cd api
pnpm i
node src/server.js
```

### Run the client
```bash
cd client/CDLHTracker-client
pnpm i
pnpm run dev
```