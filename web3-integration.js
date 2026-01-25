let provider;
let signer;
let userAddress;
let contract;

// Step 1: Connect MetaMask
async function connectWallet() {
    if (!window.ethereum) {
        alert('❌ Please install MetaMask! https://metamask.io');
        return false;
    }
    
    try {
        // Request wallet connection
        const accounts = await window.ethereum.request({
            method: 'eth_requestAccounts'
        });
        
        userAddress = accounts[0];
        
        // Setup provider
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        
        // Load contract
        contract = new ethers.Contract(
            DEPLOYED_CONTRACT.address,
            DEPLOYED_CONTRACT.abi,
            signer
        );
        
        console.log('✅ Connected:', userAddress);
        updateWalletUI();
        
        // Update wallet status in demo section
        const walletStatus = document.getElementById('walletStatus');
        if (walletStatus) {
            walletStatus.innerHTML = `
                <p style="color: green; font-weight: bold;">✅ Wallet Connected: ${userAddress.substring(0, 6)}...${userAddress.substring(38)}</p>
                <p style="color: #666; font-size: 0.9rem;">You can now register drugs on the blockchain!</p>
            `;
            walletStatus.classList.add('show');
        }
        
        return true;
    } catch (error) {
        console.error('❌ Connection failed:', error);
        alert('Connection failed: ' + error.message);
        return false;
    }
}

// Update UI to show connected wallet
function updateWalletUI() {
    const walletBtn = document.getElementById('walletBtn');
    if (walletBtn) {
        walletBtn.innerHTML = `✅ ${userAddress.substring(0, 6)}...${userAddress.substring(38)}`;
        walletBtn.disabled = true;
        walletBtn.style.opacity = '1';
    }
}

// Step 2: Create NFT on Pinata (decentralized storage)
async function createNFT(drugName, batchId, manufacturDate) {
    try {
        console.log('📸 Creating NFT on Pinata...');
        
        const nftMetadata = {
            name: `${drugName} - Batch ${batchId}`,
            description: `PharmChain NFT Passport - Drug Batch ${batchId}`,
            image: "https://via.placeholder.com/200?text=" + encodeURIComponent(drugName),
            attributes: [
                { trait_type: "Drug Name", value: drugName },
                { trait_type: "Batch ID", value: batchId },
                { trait_type: "Manufacturing Date", value: manufacturDate },
                { trait_type: "Platform", value: "PharmChain" },
                { trait_type: "Chain", value: "Ethereum Sepolia" }
            ]
        };
        
        // Upload to Pinata
        const formData = new FormData();
        const blob = new Blob([JSON.stringify(nftMetadata)], { type: 'application/json' });
        formData.append('file', blob);
        
        const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
            method: 'POST',
            headers: {
                'pinata_api_key': PINATA_API_KEY,
                'pinata_secret_api_key': PINATA_SECRET
            },
            body: formData
        });
        
        const data = await response.json();
        const ipfsHash = data.IpfsHash;
        const nftUri = `https://ipfs.io/ipfs/${ipfsHash}`;
        
        console.log('✅ NFT created:', nftUri);
        return nftUri;
    } catch (error) {
        console.error('❌ NFT creation failed:', error);
        return null;
    }
}

// Step 3: Register drug on blockchain
async function registerDrugOnChain(drugName, batchId, nftUri) {
    if (!contract) {
        alert('❌ Please connect wallet first!');
        return false;
    }
    
    try {
        console.log('⛓️ Registering on blockchain...');
        
        const tx = await contract.registerDrug(drugName, batchId, nftUri);
        console.log('⏳ Transaction:', tx.hash);
        
        const receipt = await tx.wait();
        console.log('✅ Confirmed!');
        
        return true;
    } catch (error) {
        console.error('❌ Registration failed:', error);
        alert('Error: ' + error.message);
        return false;
    }
}

// Step 4: Get drug from blockchain
async function getDrugFromChain(batchId) {
    if (!provider) {
        provider = new ethers.providers.JsonRpcProvider(
            `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`
        );
    }
    
    try {
        const readContract = new ethers.Contract(
            DEPLOYED_CONTRACT.address,
            DEPLOYED_CONTRACT.abi,
            provider
        );
        
        const drugData = await readContract.getDrug(batchId);
        return drugData;
    } catch (error) {
        console.error('Error fetching drug:', error);
        return null;
    }
}

// Check wallet on page load
window.addEventListener('load', async () => {
    if (window.ethereum && window.ethereum.selectedAddress) {
        console.log('Wallet was previously connected');
        await connectWallet();
    }
});
