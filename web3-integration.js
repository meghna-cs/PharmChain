/*************************************************
 * PharmChain – Web3 Integration (Browser Safe)
 *************************************************/

// 🚨 Absolute safety check
if (typeof ethers === "undefined") {
    throw new Error("Ethers is not available in web3-integration.js");
}

let provider;
let signer;
let userAddress;
let contract;

/**
 * Connect MetaMask Wallet
 */
async function connectWallet() {

    if (!window.ethereum) {
        alert("❌ MetaMask not detected. Please install MetaMask.");
        return false;
    }

    try {
        // Request account access
        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts"
        });

        userAddress = accounts[0];

        // Create provider & signer
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();

        // Load smart contract
        contract = new ethers.Contract(
            DEPLOYED_CONTRACT.address,
            DEPLOYED_CONTRACT.abi,
            signer
        );

        console.log("✅ Wallet connected:", userAddress);

        updateWalletUI();
        updateWalletStatus();

        return true;

    } catch (error) {
        console.error("❌ Wallet connection failed:", error);
        alert("Connection failed: " + error.message);
        return false;
    }
}

/**
 * Update top-right button
 */
function updateWalletUI() {
    const walletBtn = document.getElementById("walletBtn");
    if (!walletBtn) return;

    walletBtn.innerText =
        `✅ ${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;
    walletBtn.disabled = true;
    walletBtn.style.opacity = "1";
}

/**
 * Update demo section status
 */
function updateWalletStatus() {
    const walletStatus = document.getElementById("walletStatus");
    if (!walletStatus) return;

    walletStatus.innerHTML = `
        <p style="color: green; font-weight: bold;">
            ✅ Connected: ${userAddress}
        </p>
    `;
    walletStatus.classList.add("show");
}

/**
 * Auto-reconnect if already authorized
 */
window.addEventListener("load", async () => {
    if (window.ethereum && window.ethereum.selectedAddress) {
        await connectWallet();
    }
});
