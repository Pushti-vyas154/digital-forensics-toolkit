// Disk Forensics File Inspector Simulation

const FILE_METADATA = {
    'secret_credentials.txt': {
        name: 'secret_credentials.txt',
        type: 'Text Document',
        size: '128 Bytes',
        created: '2026-04-10 14:22:11 UTC',
        modified: '2026-04-12 09:11:05 UTC',
        accessed: '2026-04-14 08:05:22 UTC',
        status: 'Active',
        hex: `00000000  55 73 65 72 6e 61 6d 65  3a 20 61 64 6d 69 6e 0d  |Username: admin.|
00000010  0a 50 61 73 73 77 6f 72  64 3a 20 53 75 70 65 72  |.Password: Super|
00000020  53 65 63 72 65 74 31 32  33 21 0d 0a 44 42 5f 48  |Secret123!..DB_H|
00000030  6f 73 74 3a 20 31 30 2e  30 2e 30 2e 31 35 0d 0a  |ost: 10.0.0.15..|`
    },
    'deleted_payload.exe': {
        name: 'deleted_payload.exe',
        type: 'Executable (PE32)',
        size: '45,056 Bytes',
        created: '2026-04-14 09:22:10 UTC',
        modified: '2026-04-14 09:22:10 UTC',
        accessed: '2026-04-14 09:22:15 UTC',
        status: 'Deleted (Recoverable)',
        hex: `00000000  4d 5a 90 00 03 00 00 00  04 00 00 00 ff ff 00 00  |MZ..............|
00000010  b8 00 00 00 00 00 00 00  40 00 00 00 00 00 00 00  |........@.......|
00000020  00 00 00 00 00 00 00 00  00 00 00 00 00 00 00 00  |................|
00000030  00 00 00 00 00 00 00 00  00 00 00 00 80 00 00 00  |................|
00000040  0e 1f ba 0e 00 b4 09 cd  21 b8 01 4c cd 21 54 68  |........!..L.!Th|
00000050  69 73 20 70 72 6f 67 72  61 6d 20 63 61 6e 6e 6f  |is program canno|
00000060  74 20 62 65 20 72 75 6e  20 69 6e 20 44 4f 53 20  |t be run in DOS |`
    }
};

window.initDiskForensics = function() {
    const fileItems = document.querySelectorAll('.tree .file-item');
    const inspector = document.getElementById('inspector-content');

    if(!inspector) return;

    fileItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Prevent parent li click if any
            e.stopPropagation();

            const fileName = item.getAttribute('data-file');
            const data = FILE_METADATA[fileName];

            if (data) {
                const statusColor = data.status.includes('Deleted') ? 'var(--accent-red)' : 'var(--accent-green)';
                
                inspector.innerHTML = `
                    <div class="inspector-content-filled">
                        <h2 style="color: var(--accent-blue); margin-bottom: 5px;">
                            ${data.status.includes('Deleted') ? '<i class="fa-solid fa-ghost"></i>' : '<i class="fa-solid fa-file-lines"></i>'} 
                            ${data.name}
                        </h2>
                        <span style="display:inline-block; padding: 2px 8px; border-radius: 4px; border: 1px solid ${statusColor}; color: ${statusColor}; background: rgba(0,0,0,0.3); font-size: 11px;">
                            ${data.status}
                        </span>

                        <table class="metadata-table">
                            <tr><th>Type</th><td>${data.type}</td></tr>
                            <tr><th>Size</th><td>${data.size}</td></tr>
                            <tr><th>Created</th><td>${data.created}</td></tr>
                            <tr><th>Modified</th><td>${data.modified}</td></tr>
                            <tr><th>Accessed</th><td>${data.accessed}</td></tr>
                        </table>

                        <h3 style="margin-bottom: 8px;">Hex View (First 256 bytes)</h3>
                        <div class="hex-view">${data.hex}</div>
                        
                        <div style="margin-top:20px; display:flex; gap:10px;">
                            <button class="btn-primary" style="padding: 8px 16px; font-size: 12px;"><i class="fa-solid fa-download"></i> Extract Artifact</button>
                            ${data.status.includes('Deleted') ? `<button class="btn-primary" style="border-color:var(--accent-red); color:var(--accent-red); padding: 8px 16px; font-size: 12px;"><i class="fa-solid fa-hammer"></i> Recover</button>` : ''}
                        </div>
                    </div>
                `;
                
                if(window.logActivity) window.logActivity(`Inspected file artifact: ${fileName}`);
            }
        });
    });
}
