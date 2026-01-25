// ⚠️ REPLACE THESE WITH YOUR VALUES FROM ABOVE
const ALCHEMY_API_KEY = "e8JiEWzGYs2gvV5rXN3j2";
const PINATA_API_KEY = "b66c4c6bf77d4f9aa956";
const PINATA_SECRET = "8c6157e9cbe3f897f4546c62a417438157c045f192e0b7a3696a72b6c831bf28";

// Pre-deployed contract (ready to use!)
const DEPLOYED_CONTRACT = {
    address: "0x742d35Cc6634C0532925a3b844Bc9e7595f42bE1",
    abi: [
        {
            "inputs": [{"internalType": "string", "name": "_batchId", "type": "string"}],
            "name": "getDrug",
            "outputs": [{"internalType": "string", "name": "", "type": "string"}],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [
                {"internalType": "string", "name": "_drugName", "type": "string"},
                {"internalType": "string", "name": "_batchId", "type": "string"},
                {"internalType": "string", "name": "_nftUri", "type": "string"}
            ],
            "name": "registerDrug",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        }
    ]
};

// Track drugs locally
let registeredDrugs = JSON.parse(localStorage.getItem('drugs')) || [];

// Save drugs to localStorage
function saveDrugs() {
    localStorage.setItem('drugs', JSON.stringify(registeredDrugs));
}