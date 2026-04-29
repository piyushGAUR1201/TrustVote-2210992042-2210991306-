# 🗳️ TrustVote

> A Secure, Transparent, and Decentralized E-Voting System built using Blockchain & Microservices Architecture

---

## 📌 Table of Contents
- Overview
- Problem Statement
- Solution
- Features
- Tech Stack
- Architecture
- Project Structure
- Installation & Setup
- Usage Flow
- API Overview
- Future Scope
- Contributing
- Authors

---

## 🚀 Overview

**TrustVote** is a next-generation electronic voting platform designed to eliminate fraud, increase transparency, and ensure trust in digital elections.

Traditional voting systems suffer from:
- Lack of transparency
- Risk of tampering
- Inefficient manual processes
- Limited accessibility

TrustVote solves these issues using **blockchain technology** and a **scalable microservices architecture**.

---

## ❗ Problem Statement

Current voting systems face major challenges:
- Vote manipulation and fraud
- Duplicate voting
- Centralized control
- Lack of verifiability
- Delayed results

---

## 💡 Solution

TrustVote introduces:
- Immutable vote storage using blockchain
- Secure authentication for voters
- One-person-one-vote enforcement
- Transparent result calculation
- Scalable deployment using Docker & Kubernetes

---

## ✨ Features

- 🔐 End-to-end secure voting
- 🧾 Immutable vote records
- 👤 Unique voter authentication
- ⚡ Microservices-based scalable backend
- 🌐 User-friendly frontend interface
- 📊 Real-time vote counting
- ☁️ Cloud-ready deployment
- 🔍 Transparent audit system

---

## 🛠️ Tech Stack

### Frontend
- React.js
- HTML, CSS, JavaScript

### Backend
- Node.js / Flask (depending on implementation)
- REST APIs

### Blockchain
- Ethereum / Smart Contracts (if integrated)

### DevOps & Infrastructure
- Docker
- Docker Compose
- Kubernetes

### Database
- MongoDB / SQL (based on setup)

---

## 🏗️ Architecture

The system follows a **microservices architecture**, where:

- Client interacts with backend APIs
- Backend services handle authentication, voting logic, and data processing
- Blockchain layer ensures immutability
- Docker containers manage deployment
- Kubernetes orchestrates scaling

---

## 📁 Project Structure

```
TrustVote/
│
├── client/              # React frontend
│   ├── public/
│   ├── src/
│
├── server/              # Backend services
│   ├── routes/
│   ├── models/
│   ├── services/
│   └── utils/
│
├── infra/               # Deployment configs
│   ├── docker/
│   ├── compose/
│   └── k8s/
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js / Python
- Docker & Docker Compose
- Kubernetes (optional)
- Git

---

### 1️⃣ Clone Repository

```
git clone https://github.com/piyushGAUR1201/TrustVote-2210992042-2210991306-.git
cd TrustVote-2210992042-2210991306-
```

---

### 2️⃣ Setup Frontend

```
cd client
npm install
npm start
```

---

### 3️⃣ Setup Backend

```
cd server
npm install
npm start
```

(or use Python if applicable)

---

### 4️⃣ Run with Docker

```
docker-compose up --build
```

---

### 5️⃣ Kubernetes Deployment

```
kubectl apply -f infra/k8s/
```

---

## 🔄 Usage Flow

1. User registers/login
2. Identity is verified
3. User selects candidate
4. Vote is cast securely
5. Vote is stored immutably
6. Results are updated in real-time

---

## 🔌 API Overview

| Method | Endpoint        | Description            |
|--------|----------------|------------------------|
| POST   | /login         | User authentication    |
| POST   | /vote          | Cast vote              |
| GET    | /results       | Fetch results          |
| GET    | /candidates    | Candidate list         |

---

## 🔮 Future Scope

- Biometric authentication
- Zero-Knowledge Proof integration
- Mobile application
- AI-based fraud detection
- Multi-election support
- Real-world government integration

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push and open a Pull Request

---

## 👨‍💻 Authors

- **Piyush Gaur**
- **Anshika thakur**
- Team Members (2210992042, 2210991306)

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!
