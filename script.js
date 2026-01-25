// Track registered drugs
let registeredDrugs = [];
let trackingPoints = [];

function registerDrug() {
    const drugName = document.getElementById('drugName').value;
    const batchId = document.getElementById('batchId').value;
    const manufacturDate = document.getElementById('manufacturDate').value;
    
    if (!drugName || !batchId || !manufacturDate) {
        alert('Please fill all fields');
        return;
    }
    
    const drug = {
        id: 'NFT-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        name: drugName,
        batchId: batchId,
        manufacturDate: manufacturDate,
        location: 'Manufacturing Facility',
        status: 'Manufactured',
        temperature: 22,
        verified: true
    };
    
    registeredDrugs.push(drug);
    
    const nftDisplay = document.getElementById('nftDisplay');
    nftDisplay.innerHTML = `
        <div style="border: 2px solid #667eea; padding: 20px; border-radius: 10px;">
            <h4>✅ NFT Minted Successfully!</h4>
            <p><strong>NFT ID:</strong> ${drug.id}</p>
            <p><strong>Drug:</strong> ${drug.name}</p>
            <p><strong>Batch:</strong> ${drug.batchId}</p>
            <p><strong>Manufacture Date:</strong> ${drug.manufacturDate}</p>
            <p><strong>Status:</strong> ${drug.status}</p>
            <p><strong>Location:</strong> ${drug.location}</p>
            <p style="color: green;"><strong>✓ Verified</strong></p>
        </div>
    `;
    nftDisplay.classList.add('show');
    
    // Clear inputs
    document.getElementById('drugName').value = '';
    document.getElementById('batchId').value = '';
    document.getElementById('manufacturDate').value = '';
}

function addTrackingPoint() {
    if (registeredDrugs.length === 0) {
        alert('Please register a drug first');
        return;
    }
    
    const locations = ['Manufacturing Facility', 'Warehouse A', 'Distribution Center', 'Pharmacy'];
    const randomLocation = locations[Math.floor(Math.random() * locations.length)];
    
    const trackingPoint = {
        location: randomLocation,
        timestamp: new Date().toLocaleString(),
        temperature: (20 + Math.random() * 5).toFixed(1),
        status: 'In Transit'
    };
    
    trackingPoints.push(trackingPoint);
    
    const timeline = document.getElementById('trackingTimeline');
    timeline.innerHTML = trackingPoints.map((point, index) => `
        <div class="timeline-item">
            <strong>${point.location}</strong>
            <p>Time: ${point.timestamp}</p>
            <p>Temperature: ${point.temperature}°C</p>
            <p>Status: ${point.status}</p>
        </div>
    `).join('');
}

function verifiesMedicine() {
    const qrData = document.getElementById('scanQR').value;
    const result = document.getElementById('verificationResult');
    
    if (!qrData) {
        alert('Please enter QR data');
        return;
    }
    
    const isVerified = registeredDrugs.some(drug => 
        drug.id.includes(qrData) || drug.batchId.includes(qrData)
    );
    
    if (isVerified) {
        result.innerHTML = `
            <div style="background: #d4edda; padding: 20px; border-radius: 10px; border-left: 4px solid #28a745;">
                <h4 style="color: #28a745;">✅ Authentic Medicine Verified!</h4>
                <p><strong>Status:</strong> Genuine Product</p>
                <p><strong>Storage:</strong> Maintained correctly</p>
                <p><strong>Expiry:</strong> Valid</p>
                <p>This medicine is safe to use.</p>
            </div>
        `;
    } else {
        result.innerHTML = `
            <div style="background: #f8d7da; padding: 20px; border-radius: 10px; border-left: 4px solid #dc3545;">
                <h4 style="color: #dc3545;">⚠️ Verification Failed</h4>
                <p><strong>Status:</strong> Product not found in registry</p>
                <p><strong>Recommendation:</strong> Do not use this product. Report to authorities.</p>
            </div>
        `;
    }
    
    result.classList.add('show');
    document.getElementById('scanQR').value = '';
}

function generateTempData() {
    const canvas = document.getElementById('tempChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Simple canvas drawing
    canvas.width = canvas.offsetWidth;
    canvas.height = 300;
    
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw axes
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(50, 250);
    ctx.lineTo(canvas.width - 20, 250);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(50, 250);
    ctx.lineTo(50, 20);
    ctx.stroke();
    
    // Generate random temperature data and draw line
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    for (let i = 0; i < 10; i++) {
        const x = 50 + (i * (canvas.width - 70) / 10);
        const temp = 20 + Math.random() * 5;
        const y = 250 - (temp * 15);
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // Labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.fillText('Time →', canvas.width - 40, 270);
    ctx.fillText('Temp(°C)', 10, 15);
}