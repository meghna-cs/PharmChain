// 🔥 FORCE GLOBAL DEMO MODE
window.DEMO_MODE = true;
console.warn("🔥 DEMO MODE IS ENABLED (global)");

/*************************************************
 * PharmChain – Web3 Configuration
 * Browser-compatible (GitHub Pages / Live Server)
 *************************************************/

/**
 * ⚠️ IMPORTANT (Hackathon Note)
 * These keys are PUBLIC in frontend code.
 * Rotate them after the hackathon.
 */

// ================= RPC CONFIG =================

// Alchemy – Sepolia RPC
const ALCHEMY_API_KEY = "e8JiEWzGYs2gvV5rXN3j2";
const SEPOLIA_RPC_URL = `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`;

// ================= IPFS / PINATA =================

// Pinata (demo use only)
const PINATA_API_KEY = "b66c4c6bf77d4f9aa956";
const PINATA_SECRET =
    "8c6157e9cbe3f897f4546c62a417438157c045f192e0b7a3696a72b6c831bf28";

// ================= DEMO MODE FLAG =================

/**
 * ⚠️ DEMO MODE
 * - true  → skips blockchain writes (no tx failures)
 * - false → uses real Sepolia contract
 */
const DEMO_MODE = true;

// ================= SMART CONTRACT =================

/**
 * NOTE:
 * The previous address you used was a MAINNET address.
 * That is why transactions were failing.
 *
 * In DEMO_MODE, this address is NOT used for writes.
 */
const DEPLOYED_CONTRACT = {
    address: "0x0000000000000000000000000000000000000000", // placeholder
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

// ================= LOCAL STORAGE =================

// Frontend-only registry (demo-safe)
let registeredDrugs = JSON.parse(localStorage.getItem("drugs")) || [];

function saveDrugs() {
    localStorage.setItem("drugs", JSON.stringify(registeredDrugs));
}

