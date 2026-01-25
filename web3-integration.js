/*************************************************
 * PharmChain – Web3 Integration (Browser Safe)
 *************************************************/

// 🚨 Hard safety check
if (typeof ethers === "undefined") {
    throw new Error("Ethers is not available in web3-integration.js");
}

let provider;
let signer;
let userAddress;
let contract;

/* =================================================
   WALLET CONNECTION
================================================= */

window.connectWallet = async function () {
    if (!window.ethereum) {
        alert("❌ MetaMask not detected. Please install MetaMask.");
        return false;
    }

    try {
        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts"
        });

        userAddress = accounts[0];

        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();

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
};

function updateWalletUI() {
    const walletBtn = document.getElementById("walletBtn");
    if (!walletBtn) return;

    walletBtn.innerText =
        `✅ ${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;
    walletBtn.disabled = true;
}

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

/* =================================================
   NFT CREATION (IPFS / PINATA)
================================================= */

window.createNFT = async function (drugName, batchId, manufacturDate) {
    try {
        console.log("📦 Creating NFT metadata...");

        const metadata = {
            name: `${drugName} – Batch ${batchId}`,
            description: "PharmChain Drug Passport NFT",
            attributes: [
                { trait_type: "Drug Name", value: drugName },
                { trait_type: "Batch ID", value: batchId },
                { trait_type: "Manufacture Date", value: manufacturDate },
                { trait_type: "Network", value: "Ethereum Sepolia" }
            ]
        };

        const blob = new Blob(
            [JSON.stringify(metadata)],
            { type: "application/json" }
        );

        const formData = new FormData();
        formData.append("file", blob);

        const response = await fetch(
            "https://api.pinata.cloud/pinning/pinFileToIPFS",
            {
                method: "POST",
                headers: {
                    "pinata_api_key": PINATA_API_KEY,
                    "pinata_secret_api_key": PINATA_SECRET
                },
                body: formData
            }
        );

        const result = await response.json();

        if (!result.IpfsHash) {
            throw new Error("IPFS upload failed");
        }

        const ipfsUrl = `https://ipfs.io/ipfs/${result.IpfsHash}`;
        console.log("✅ NFT created:", ipfsUrl);

        return ipfsUrl;

    } catch (error) {
        console.error("❌ createNFT failed:", error);
        alert("NFT creation failed. Check console.");
        return null;
    }
};

/* =================================================
   BLOCKCHAIN WRITE
================================================= */

window.registerDrugOnChain = async function (drugName, batchId, nftUri) {

    // ✅ DEMO MODE: skip blockchain write
    if (typeof DEMO_MODE !== "undefined" && DEMO_MODE === true) {
        console.warn("⚠️ DEMO MODE ENABLED — skipping blockchain transaction");

        // simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        return true; // pretend success
    }

    // 🔴 REAL BLOCKCHAIN MODE
    if (!contract) {
        alert("❌ Please connect wallet first");
        return false;
    }

    try {
        console.log("⛓️ Sending transaction to blockchain...");

        const tx = await contract.registerDrug(
            drugName,
            batchId,
            nftUri
        );

        console.log("⏳ Tx hash:", tx.hash);
        await tx.wait();

        console.log("✅ Drug registered on blockchain");
        return true;

    } catch (error) {
        console.error("❌ Blockchain write failed:", error);
        alert("Blockchain transaction failed");
        return false;
    }
};

/* =================================================
   BLOCKCHAIN READ (FREE)
================================================= */

window.getDrugFromChain = async function (batchId) {
    try {
        const readProvider = new ethers.providers.JsonRpcProvider(
            `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`
        );

        const readContract = new ethers.Contract(
            DEPLOYED_CONTRACT.address,
            DEPLOYED_CONTRACT.abi,
            readProvider
        );

        return await readContract.getDrug(batchId);

    } catch (error) {
        console.error("❌ Read failed:", error);
        return null;
    }
};

/* =================================================
   AUTO-RECONNECT
================================================= */

window.addEventListener("load", async () => {
    if (window.ethereum && window.ethereum.selectedAddress) {
        await window.connectWallet();
    }
});

