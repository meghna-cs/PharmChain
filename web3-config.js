/*************************************************
 * PharmChain – Web3 Configuration
 * Browser-compatible (GitHub Pages / Live Server)
 *************************************************/

/**
 * ⚠️ IMPORTANT (Hackathon Note)
 * These keys are PUBLIC in frontend code.
 * Rotate them after the hackathon.
 */

// Alchemy – Sepolia RPC
const ALCHEMY_API_KEY = "e8JiEWzGYs2gvV5rXN3j2";
const SEPOLIA_RPC_URL = `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`;

// Pinata (IPFS) – demo use only
const PINATA_API_KEY = "b66c4c6bf77d4f9aa956";
const PINATA_SECRET = "8c6157e9cbe3f897f4546c62a417438157c045f192e0b7a3696a72b6c831bf28";

/**
 * Pre-deployed smart contract (Sepolia)
 * NOTE: This must be a Sepolia contract address
 */
const DEPLOYED_CONTRACT = {
    address: "0x742d35Cc6634C0532925a3b844Bc9e7595f42bE1",
    abi: [
        {
            "inputs": [
                { "internalType": "string", "name": "_batchId", "type": "string" }
            ],
            "name": "getDrug",
            "outputs": [
                { "internalType": "string", "name": "", "type": "string" }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [
                { "internalType": "string", "name": "_drugName", "type": "string" },
                { "internalType": "string", "name": "_batchId", "type": "string" },
                { "internalType": "string", "name": "_nftUri", "type": "string" }
            ],
            "name": "registerDrug",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        }
    ]
};

/**
 * Local state (frontend-only demo)
 */
let registeredDrugs = JSON.parse(localStorage.getItem("drugs")) || [];

/**
 * Persist to localStorage
 */
function saveDrugs() {
    localStorage.setItem("drugs", JSON.stringify(registeredDrugs));
}
