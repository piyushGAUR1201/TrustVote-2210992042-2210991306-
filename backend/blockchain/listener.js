const { ethers } = require('ethers');
const Candidate = require('../models/Candidate');
const fs = require('fs');
const path = require('path');

// Dynamically load the ABI
const artifactPath = path.join(__dirname, '../../smart_contracts/artifacts/contracts/Voting.sol/Voting.json');
let VotingArtifact;
try {
  VotingArtifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
} catch (err) {
  console.log("Voting artifacts not found. Make sure to compile smart contracts first.");
}

// Default first deployment address on Local Hardhat Network Node
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 

async function setupBlockchainListener() {
  if (!VotingArtifact) return;

  try {
    const provider = new ethers.JsonRpcProvider('http://127.0.0.1:8545');
    const contract = new ethers.Contract(CONTRACT_ADDRESS, VotingArtifact.abi, provider);

    console.log("Listening to Blockchain events on contract:", CONTRACT_ADDRESS);

    // Sync state on startup (Catches up any missed events)
    try {
      const allCandidates = await contract.getAllCandidates();
      for (let c of allCandidates) {
        const candidateId = Number(c.id);
        const name = c.name;
        const voteCount = Number(c.voteCount);
        
        if (candidateId > 0) {
          await Candidate.findOneAndUpdate(
            { candidateId },
            { candidateId, name, voteCount },
            { upsert: true, new: true }
          );
        }
      }
      console.log("Synced all historical candidates from blockchain to DB.");
    } catch (err) {
      console.error("Failed to sync historical candidates:", err.message);
    }

    contract.on("CandidateAdded", async (candidateId, name, event) => {
      console.log(`Blockchain Event: CandidateAdded - ID: ${candidateId}, Name: ${name}`);
      try {
        const id = Number(candidateId);
        const existing = await Candidate.findOne({ candidateId: id });
        if (!existing) {
          const newCandidate = new Candidate({ candidateId: id, name, voteCount: 0 });
          await newCandidate.save();
          console.log(`Saved Candidate ${name} object to DB.`);
        }
      } catch (err) {
        console.error("DB Error on CandidateAdded:", err);
      }
    });

    contract.on("Voted", async (voter, candidateId, event) => {
      console.log(`Blockchain Event: Voted - Voter: ${voter}, Candidate: ${candidateId}`);
      try {
        const id = Number(candidateId);
        await Candidate.findOneAndUpdate(
          { candidateId: id },
          { $inc: { voteCount: 1 } }
        );
        console.log(`Updated vote count for Candidate ID ${id} in DB`);
      } catch (err) {
        console.error("DB Error on Voted:", err);
      }
    });

  } catch (err) {
    console.error("Error setting up blockchain listener:", err);
  }
}

module.exports = setupBlockchainListener;
