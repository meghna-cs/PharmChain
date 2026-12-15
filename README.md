# 💊 PharmChain

> **Blockchain-Based Pharmaceutical Supply Chain Verification**

A decentralized web application that combats counterfeit medicines through verifiable drug batch registration, NFT-based digital passports, and transparent supply chain tracking using blockchain, IPFS, and Web3 technology.

## 🚀 Quick Links

- **[Live Demo](https://meghna-cs.github.io/pharmchain/)** - Try it now on GitHub Pages
- **Requirements:** MetaMask installed + Sepolia Test Network selected

## 🧠 Problem Statement

The pharmaceutical industry faces critical challenges:

- **250,000+ deaths annually** due to counterfeit medicines
- Up to **10% counterfeit drugs** in circulation in developing countries
- **$200+ billion** in annual losses for the pharmaceutical industry
- **No end-to-end transparency** in current supply chains
- **Lack of consumer-verifiable authenticity** mechanisms

## 💡 Solution

PharmChain implements a hybrid on-chain + off-chain architecture with the following features:

### Core Features

| Feature | Description |
|---------|-------------|
| **🧾 Drug Batch Registration** | Each drug batch is registered with a unique batch ID and metadata |
| **🎨 NFT Drug Passport** | NFT stored on IPFS serving as a tamper-proof digital passport |
| **🔗 Blockchain Anchoring** | Critical checkpoints anchored on-chain for immutability |
| **📦 Supply Chain Tracking** | Real-time location, temperature, and status updates |
| **👩‍⚕️ Consumer Verification** | Anyone can verify medicine authenticity using batch ID |

## 🏗️ Architecture

```
┌─────────────────────────────────────┐
│      Frontend (HTML/CSS/JS)         │
├─────────────────────────────────────┤
│  • Drug Registration Form           │
│  • Supply Chain Dashboard           │
│  • Verification Interface           │
├─────────────────────────────────────┤
│         Web3 Integration Layer      │
├───────────┬──────────────┬──────────┤
│ MetaMask  │  Ethers.js   │  IPFS    │
│ (Wallet)  │  (Web3)      │ (Pinata) │
├───────────┴──────────────┴──────────┤
│  Ethereum Sepolia Testnet (Blockchain)
└─────────────────────────────────────┘
```

### Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | HTML5, CSS3, JavaScript |
| **Web3 Library** | Ethers.js |
| **Wallet** | MetaMask |
| **Storage** | IPFS (Pinata) |
| **Blockchain** | Ethereum Sepolia Testnet |
| **Hosting** | GitHub Pages |

## 📋 Demo Mode (Important)

This project runs in **DEMO MODE** for enhanced stability and accessibility during demonstrations.

### What Demo Mode Provides

| Feature | Status |
|---------|--------|
| IPFS metadata upload | ✅ Real |
| Blockchain write transactions | ❌ Simulated |
| UI flow & verification | ✅ Fully functional |
| Gas fee requirements | ❌ Not needed |

### Why Demo Mode?

- ✨ Prevents testnet instability during live presentations
- 💰 Eliminates gas dependency for fair judging
- 🏗️ Demonstrates scalable real-world architecture
- 🚀 Ensures zero transaction failures during demos

**Note:** In production, blockchain writes can be enabled by deploying a smart contract to Sepolia/Mainnet.

## 🔐 Wallet & Network Setup

| Component | Details |
|-----------|---------|
| **Wallet** | MetaMask |
| **Network** | Ethereum Sepolia Testnet |
| **Test ETH** | Development only |
| **Real Funds** | Not required |

## 📁 Project Structure

```
pharmchain/
├── index.html              # Main UI
├── styles.css              # Styling
├── script.js               # UI logic
├── web3-config.js          # Web3 configuration & demo mode
├── web3-integration.js     # Wallet, IPFS, blockchain logic
└── README.md               # Project documentation
```

🛠️ Technologies Used

HTML5, CSS3, JavaScript

Ethers.js

MetaMask

IPFS (Pinata)

Ethereum Sepolia Testnet

GitHub Pages

## 🛠️ Getting Started

### Prerequisites

- [MetaMask](https://metamask.io/) browser extension
- Ethereum Sepolia Testnet configured in MetaMask
- Any modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/meghna-cs/pharmchain.git
   cd pharmchain
   ```

2. **Open in your browser**
   - Option A: Open `index.html` directly in your browser
   - Option B: Use a local server (VS Code Live Server, Python HTTP server, etc.)

3. **Configure MetaMask**
   - Install MetaMask extension
   - Switch to **Sepolia Test Network**
   - You're ready to go!

### Usage

1. Open the application in your browser
2. Connect your MetaMask wallet
3. Register drug batches with batch ID and metadata
4. View auto-generated IPFS-stored NFT digital passports
5. Track supply chain journey (demo simulation)
6. Verify medicine authenticity using batch ID

## 🧩 Future Enhancements

- [ ] Deploy smart contract to Sepolia/Mainnet
- [ ] On-chain supply chain checkpoints
- [ ] Role-based access control (manufacturer, distributor, pharmacy)
- [ ] QR-code scanning for consumers
- [ ] Backend API for IoT device integration
- [ ] Real-time location tracking via GPS
- [ ] Temperature monitoring integration
- [ ] Multi-language support

## 👥 Team - Army Sync

- **Meghna Dutta: Frontend** 
- **Arghyadeep Bag: Blockchain**

Built with ❤️ for the DUHack hackathon

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Ethereum Community** for blockchain infrastructure
- **Pinata** for IPFS hosting
- **Ethers.js** for Web3 integration
- **DUHack** hackathon organizers

---

## 📞 Support

For questions or issues, please open an issue in the repository or reach out to the team directly.

**Happy exploring! 🚀**
