// Acquisition Simulation Logic

window.initAcquisition = function() {
    const startBtn = document.getElementById('start-imaging-btn');
    const progressContainer = document.getElementById('imaging-progress-container');
    const progressBar = document.getElementById('imaging-bar');
    const statusText = document.getElementById('imaging-status-text');
    const hashResults = document.getElementById('hash-results');
    const hashDisplay = document.getElementById('img-md5');

    if (!startBtn) return;

    startBtn.addEventListener('click', () => {
        // Reset UI
        startBtn.classList.add('hidden');
        progressContainer.classList.remove('hidden');
        hashResults.classList.add('hidden');
        progressBar.style.width = '0%';
        
        let progress = 0;
        statusText.innerText = `Acquiring Image (Sector 0)... ${progress}%`;

        if(window.logActivity) window.logActivity("Started disk acquisition (Physical Drive)");

        const interval = setInterval(() => {
            // Speed varies for realism
            progress += Math.floor(Math.random() * 5) + 1;
            
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                progressBar.style.width = '100%';
                statusText.innerText = "Verifying Hashes... Please wait.";
                progressBar.style.background = '#39FF14'; // turn green
                
                // Simulate hash delay
                setTimeout(() => {
                    statusText.innerText = "Acquisition Verified & Complete";
                    hashResults.classList.remove('hidden');
                    
                    // Generate a fake hash for realism
                    const fakeHash = Array.from({length: 32}, () => Math.floor(Math.random() * 16).toString(16)).join('');
                    hashDisplay.innerText = fakeHash;
                    
                    if(window.logActivity) window.logActivity(`Acquisition completed. Hash: ${fakeHash.substring(0,8)}...`);
                    
                    // Allow reset after 5 seconds to simulate taking a new image
                    setTimeout(() => {
                        startBtn.classList.remove('hidden');
                        startBtn.innerHTML = '<i class="fa-solid fa-rotate-left"></i> Start New Acquisition';
                        progressBar.style.background = 'var(--accent-blue)';
                    }, 5000);

                }, 1500);

            } else {
                progressBar.style.width = `${progress}%`;
                const sector = Math.floor((progress / 100) * 976773168); // fake sector numbers based on 500GB
                statusText.innerText = `Acquiring Sector ${sector.toLocaleString()}... ${progress}%`;
            }
        }, 100);
    });
}
