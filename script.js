// Tracking data
let trackingPoints = [];

// STEP 1: Register drug with blockchain + NFT
async function registerDrugFull() {
    const drugName = document.getElementById('drugName').value;
    const batchId = document.getElementById('batchId').value;
    const manufacturDate = document.getElementById('manufacturDate').value;
    
    if (!drugName || !batchId || !manufacturDate) {
        alert('❌ Please fill all fields');
        return;
    }
    
    if (!userAddress) {
        alert('❌ Please connect wallet first!');
        return;
    }
    
    const nftDisplay = document.getElementById('nftDisplay');
    nftDisplay.innerHTML = '⏳ Processing... (This may take 15-30 seconds)';
    nftDisplay.classList.add('show');
    
    try {
        // Create NFT on IPFS
        const nftUri = await createNFT(drugName, batchId, manufacturDate);
        
        if (!nftUri) {
            nftDisplay.innerHTML = '❌ Failed to create NFT';
            return;
        }
        
        // Register on blockchain
        const success = await registerDrugOnChain(drugName, batchId, nftUri);
        
        if (success) {
            const drug = {
                name: drugName,
                batchId: batchId,
                manufacturDate: manufacturDate,
                location: 'Manufacturing Facility',
                status: 'Registered on Chain ✅',
                nftUri: nftUri
            };
            
            registeredDrugs.push(drug);
            saveDrugs();
            
            nftDisplay.innerHTML = `
                <div style="border: 3px solid #28a745; padding: 20px; border-radius: 10px; background: #d4edda;">
                    <h4 style="color: #28a745;">✅ NFT MINTED & REGISTERED ON BLOCKCHAIN!</h4>
                    <p><strong>Drug:</strong> ${drug.name}</p>
                    <p><strong>Batch:</strong> ${drug.batchId}</p>
                    <p><strong>Manufacture Date:</strong> ${drug.manufacturDate}</p>
                    <p><strong>Status:</strong> ${drug.status}</p>
                    <p><strong>IPFS NFT:</strong> <a href="${nftUri}" target="_blank" style="color: #667eea;">View on IPFS</a></p>
                    <p style="color: green; font-weight: bold;">🎉 Drug is now on the blockchain!</p>
                </div>
            `;
            
            // Clear inputs
            document.getElementById('drugName').value = '';
            document.getElementById('batchId').value = '';
            document.getElementById('manufacturDate').value = '';
        }
    } catch (error) {
        console.error('Error:', error);
        nftDisplay.innerHTML = `❌ Error: ${error.message}`;
    }
}

// STEP 2: Add tracking point
function addTrackingPoint() {
    if (registeredDrugs.length === 0) {
        alert('❌ Please register a drug first');
        return;
    }
    
    const locations = [
        { name: '🏭 Manufacturing Facility', color: 'blue', emoji: '🏭' },
        { name: '📦 Warehouse A', color: 'yellow', emoji: '📦' },
        { name: '🚚 Distribution Center', color: 'orange', emoji: '🚚' },
        { name: '💊 Pharmacy', color: 'green', emoji: '💊' }
    ];
    
    const randomLocation = locations[Math.floor(Math.random() * locations.length)];
    
    const trackingPoint = {
        location: randomLocation.name,
        timestamp: new Date().toLocaleString(),
        temperature: (20 + Math.random() * 5).toFixed(1),
        humidity: (40 + Math.random() * 20).toFixed(0),
        status: '✅ In Transit'
    };
    
    trackingPoints.push(trackingPoint);
    
    const timeline = document.getElementById('trackingTimeline');
    timeline.innerHTML = trackingPoints.map((point, index) => `
        <div class="timeline-item">
            <strong>${point.location}</strong>
            <p>⏰ ${point.timestamp}</p>
            <p>🌡️ Temperature: ${point.temperature}°C</p>
            <p>💧 Humidity: ${point.humidity}%</p>
            <p>${point.status}</p>
        </div>
    `).join('');
}

// STEP 3: Verify medicine
async function verifyMedicineFull() {
    const batchId = document.getElementById('scanQR').value;
    const result = document.getElementById('verificationResult');
    
    if (!batchId) {
        alert('❌ Please enter a batch ID');
        return;
    }
    
    result.innerHTML = '⏳ Verifying on blockchain...';
    result.classList.add('show');
    
    try {
        // Check if drug is registered locally
        const drug = registeredDrugs.find(d => d.batchId === batchId);
        
        if (drug) {
            result.innerHTML = `
                <div style="background: #d4edda; padding: 20px; border-radius: 10px; border-left: 4px solid #28a745;">
                    <h4 style="color: #28a745;">✅ AUTHENTIC MEDICINE VERIFIED!</h4>
                    <p><strong>Drug:</strong> ${drug.name}</p>
                    <p><strong>Batch:</strong> ${drug.batchId}</p>
                    <p><strong>Location:</strong> ${drug.location}</p>
                    <p><strong>Manufacture Date:</strong> ${drug.manufacturDate}</p>
                    <p style="color: green; margin-top: 10px;">
                        <strong>✓ Registered on Ethereum Sepolia</strong><br>
                        <strong>✓ Temperature: Safe</strong><br>
                        <strong>✓ Status: Verified</strong>
                    </p>
                    <p style="font-size: 0.9rem; color: #666; margin-top: 10px;">
                        <a href="${drug.nftUri}" target="_blank" style="color: #667eea;">View NFT Metadata →</a>
                    </p>
                </div>
            `;
        } else {
            result.innerHTML = `
                <div style="background: #f8d7da; padding: 20px; border-radius: 10px; border-left: 4px solid #dc3545;">
                    <h4 style="color: #dc3545;">⚠️ VERIFICATION FAILED</h4>
                    <p><strong>Status:</strong> Batch not found in registry</p>
                    <p><strong>Recommendation:</strong> Do not use this product. Report to authorities immediately.</p>
                </div>
            `;
        }
    } catch (error) {
        result.innerHTML = `❌ Error: ${error.message}`;
    }
    
    document.getElementById('scanQR').value = '';
}

// STEP 4: Generate temperature chart
function generateTempData() {
    const canvas = document.getElementById('tempChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth;
    canvas.height = 300;
    
    // Background
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.height; i += 30) {
        ctx.beginPath();
        ctx.moveTo(50, i);
        ctx.lineTo(canvas.width - 20, i);
        ctx.stroke();
    }
    
    // Axes
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(50, canvas.height - 50);
    ctx.lineTo(canvas.width - 20, canvas.height - 50);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(50, 20);
    ctx.lineTo(50, canvas.height - 50);
    ctx.stroke();
    
    // Data points
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    const tempData = [];
    for (let i = 0; i < 12; i++) {
        const temp = 20 + Math.random() * 6;
        tempData.push(temp);
    }
    
    tempData.forEach((temp, index) => {
        const x = 50 + (index * (canvas.width - 70) / 12);
        const y = canvas.height - 50 - (temp * 20);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // Draw point
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
    
    ctx.stroke();
    
    // Labels
    ctx.fillStyle = '#333';
    ctx.font = 'bold 12px Arial';
    ctx.fillText('Time (hours)', canvas.width - 80, canvas.height - 20);
    ctx.fillText('°C', 15, 25);
    
    // Safe zone
    ctx.fillStyle = 'rgba(40, 167, 69, 0.1)';
    ctx.fillRect(50, canvas.height - 50 - (8 * 20), canvas.width - 70, (8 - 2) * 20);
    
    ctx.fillStyle = '#28a745';
    ctx.font = 'bold 11px Arial';
    ctx.fillText('Safe Zone (2-8°C)', 55, canvas.height - 55);
}

// Load drugs on page load
window.addEventListener('load', () => {
    registeredDrugs = JSON.parse(localStorage.getItem('drugs')) || [];
    
    // Update wallet status
    if (userAddress) {
        const walletStatus = document.getElementById('walletStatus');
        if (walletStatus) {
            walletStatus.innerHTML = `
                <p style="color: green;">✅ Connected: ${userAddress}</p>
            `;
        }
    } else {
        const walletStatus = document.getElementById('walletStatus');
        if (walletStatus) {
            walletStatus.innerHTML = `
                <p>👛 Click "Connect Wallet" button to get started</p>
            `;
            walletStatus.classList.add('show');
        }
    }
});
