#!/bin/bash

echo "=========================================="
echo "Starting TrustVote Blockchain Voting System"
echo "=========================================="

# 1. Start Hardhat Node
echo "[1/4] Starting Local Hardhat Node..."
cd smart_contracts
npx hardhat node > hardhat_node.log 2>&1 &
HARDHAT_PID=$!
sleep 4 # wait for node to start

# 2. Deploy Contract
echo "[2/4] Deploying Smart Contracts..."
npx hardhat run scripts/deploy.js --network localhost
echo "Deployment Complete."
cd ..

# 3. Start Backend
echo "[3/4] Starting Backend Node.js Server..."
cd backend
npm run dev > backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# 4. Start Frontend
echo "[4/4] Starting Frontend React Server..."
cd frontend
npm run dev &
FRONTEND_PID=$!

echo "=========================================="
echo "All Services Started Successfully!"
echo "Hardhat PID: $HARDHAT_PID"
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Access the app at: http://localhost:5173"
echo "=========================================="
echo ""
echo "To stop all services, run:"
echo "kill $HARDHAT_PID $BACKEND_PID $FRONTEND_PID"

wait
