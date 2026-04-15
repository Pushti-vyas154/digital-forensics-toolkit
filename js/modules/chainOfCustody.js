// Chain of Custody Logic

// Simple MD5 mock generator for frontend demo purposes
function generateMockMD5(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; 
    }
    const hex = Math.abs(hash).toString(16).padEnd(32, '0');
    let result = '';
    for(let i=0; i<32; i++) {
        result += hex[i] || Math.floor(Math.random() * 16).toString(16);
    }
    return result;
}

window.initChainOfCustody = function() {
    const form = document.getElementById('evidence-form');
    const tableBody = document.querySelector('#evidence-table tbody');

    // Load existing
    const loadEvidence = () => {
        const stored = localStorage.getItem('dfir_evidence');
        if (stored) {
            const evidence = JSON.parse(stored);
            tableBody.innerHTML = '';
            evidence.forEach(item => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${item.caseId}</strong></td>
                    <td>${item.desc}</td>
                    <td class="mono-text" style="color: var(--accent-blue)">${item.hash}</td>
                    <td>${item.custodian}</td>
                    <td>${item.timestamp}</td>
                `;
                tableBody.appendChild(tr);
            });
        }
    };

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const caseId = document.getElementById('ev-case-id').value.trim().toUpperCase();
            const desc = document.getElementById('ev-desc').value.trim();
            const custodian = document.getElementById('ev-custodian').value.trim();
            
            const itemStr = caseId + desc + Date.now().toString();
            const hash = generateMockMD5(itemStr);
            const timestamp = new Date().toLocaleString();

            const newItem = { caseId, desc, hash, custodian, timestamp };

            // Save to LS
            const stored = localStorage.getItem('dfir_evidence');
            let evidenceList = stored ? JSON.parse(stored) : [];
            evidenceList.push(newItem);
            localStorage.setItem('dfir_evidence', JSON.stringify(evidenceList));

            form.reset();
            loadEvidence();
            
            if(window.updateDashboardMetrics) window.updateDashboardMetrics();
            if(window.logActivity) window.logActivity(`Logged new evidence for ${caseId} (${hash.substring(0,8)}...)`);
        });
    }

    loadEvidence();
}
