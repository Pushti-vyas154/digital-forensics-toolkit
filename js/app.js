document.addEventListener('DOMContentLoaded', () => {
    
    // --- Secure Lock Screen Logic ---
    const lockScreen = document.getElementById('lock-screen');
    const authCodeInput = document.getElementById('auth-code');
    const unlockBtn = document.getElementById('unlock-btn');
    const authError = document.getElementById('auth-error');

    if(unlockBtn && lockScreen) {
        unlockBtn.addEventListener('click', () => {
            const code = authCodeInput.value.trim().toLowerCase();
            // Secure hash matching simulation - 'admin' unlocks it
            if(code === 'admin') {
                lockScreen.classList.add('hidden');
                authCodeInput.value = '';
                authError.style.display = 'none';
                if(window.logActivity) window.logActivity("Investigator successfully authenticated.");
            } else {
                authError.style.display = 'block';
            }
        });
        
        // Enter key to unlock
        authCodeInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') unlockBtn.click();
        });
    }

    // --- Navigation Logic ---
    const navLinks = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('.view-section');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Remove active classes
            navLinks.forEach(n => n.classList.remove('active'));
            sections.forEach(s => s.classList.add('hidden'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked
            link.classList.add('active');
            
            // Show target section
            const targetId = link.getAttribute('data-target');
            const targetEl = document.getElementById(targetId);
            if(targetEl) {
                targetEl.classList.remove('hidden');
                targetEl.classList.add('active');
            }
        });
    });

    // 2. Dashboard Metrics updates (mock global state updater)
    window.updateDashboardMetrics = function() {
        const evidenceStr = localStorage.getItem('dfir_evidence');
        if(evidenceStr) {
            const evList = JSON.parse(evidenceStr);
            document.getElementById('metric-evidence').innerText = evList.length;
            // Fake active cases calc based on unique cases
            const cases = new Set(evList.map(e => e.caseId));
            document.getElementById('metric-cases').innerText = cases.size > 0 ? cases.size : 3;
        }
    }

    window.logActivity = function(actionText) {
        const list = document.getElementById('activity-log');
        if(!list) return;
        const li = document.createElement('li');
        const time = new Date().toLocaleTimeString();
        li.innerHTML = `<span>${actionText}</span> <span class="time">${time}</span>`;
        list.prepend(li);
        
        // Keep only last 5
        if(list.children.length > 5) {
            list.removeChild(list.lastChild);
        }
    }

    // --- Search functionality ---
    const searchInput = document.getElementById('global-search');
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const tableRows = document.querySelectorAll('#evidence-table tbody tr');
            
            // Switch to Chain of Custody tab automatically if searching
            if (term.length > 0 && !navLinks[1].classList.contains('active')) {
                navLinks[1].click(); // Simulate click on Chain of Custody tab
            }

            tableRows.forEach(row => {
                const text = row.innerText.toLowerCase();
                if(text.includes(term)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }

    // --- Avatar Dropdown & Export ---
    const avatarToggle = document.getElementById('avatar-toggle');
    const profileDropdown = document.getElementById('profile-dropdown');
    
    if(avatarToggle && profileDropdown) {
        // Toggle menu
        avatarToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
        });

        // Close when clicking outside
        document.addEventListener('click', () => {
            profileDropdown.classList.remove('active');
        });
        
        // Prevent closing when clicking inside the dropdown
        profileDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });
        
        // Export Ledger Functionality (Highly Professional touch)
        const exportBtn = document.getElementById('export-data-btn');
        if(exportBtn) {
            exportBtn.addEventListener('click', () => {
                const stored = localStorage.getItem('dfir_evidence');
                if(!stored) {
                    alert('No Chain of Custody data to export.');
                    return;
                }
                
                // Create JSON Blob
                const dataStr = JSON.stringify(JSON.parse(stored), null, 4);
                const blob = new Blob([dataStr], {type: "application/json"});
                const url  = URL.createObjectURL(blob);
                
                // Trigger Download
                const a = document.createElement('a');
                a.href = url;
                a.download = `DFIR_ChainOfCustody_${Date.now()}.json`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                
                profileDropdown.classList.remove('active');
                window.logActivity("Admin Exported Chain of Custody Ledger.");
            });
        }
        
        // Settings Modal Toggle
        const settingsBtn = document.getElementById('open-settings-btn');
        const settingsModal = document.getElementById('settings-modal');
        const closeSettingsBtn = document.getElementById('close-settings');
        
        if(settingsBtn && settingsModal) {
            settingsBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                settingsModal.classList.remove('hidden');
                profileDropdown.classList.remove('active');
            });
            
            closeSettingsBtn.addEventListener('click', () => {
                settingsModal.classList.add('hidden');
            });
        }
        
        // Secure Logout Toggle
        const logoutBtn = document.getElementById('logout-btn');
        if(logoutBtn && lockScreen) {
            logoutBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                // Return to lock screen
                lockScreen.classList.remove('hidden');
                profileDropdown.classList.remove('active');
                
                // Switch back to dashboard implicitly to secure investigation data
                navLinks[0].click(); 
            });
        }
    }
    
    // --- Database Purge Sequence ---
    const purgeDbBtn = document.getElementById('purge-db-btn');
    if(purgeDbBtn) {
        purgeDbBtn.addEventListener('click', () => {
            const confirmPurge = confirm("FATAL WARNING: You are about to permanently delete all evidence records from the Chain of Custody ledger. This action cannot be undone.\n\nProceed to purge?");
            if(confirmPurge) {
                localStorage.removeItem('dfir_evidence');
                alert("Database purged successfully.");
                window.location.reload(); // Reload to reset all states
            }
        });
    }

    // Initialize modules from global context
    if(window.initChainOfCustody) window.initChainOfCustody();
    if(window.initAcquisition) window.initAcquisition();
    if(window.initMemoryForensics) window.initMemoryForensics();
    if(window.initDiskForensics) window.initDiskForensics();

    // Initial population
    window.updateDashboardMetrics();
    window.logActivity("System Initialized. Engine v2.4.1 online.");
});
