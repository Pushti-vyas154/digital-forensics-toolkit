// Memory Forensics Simulation Logic

const MOCK_OUTPUTS = {
    'pslist': `Offset(V)  Name                    PID   PPID   Thds     Hnds   Sess  Wow64 Start                          Exit                          
---------- -------------------- ------ ------ ------ -------- ------ ------ ------------------------------ ------------------------------
0x9e8bf040 System                    4      0    120      641 ------      0                                                              
0x9f4a5040 smss.exe                328      4      3       35 ------      0 2026-04-14 08:12:35 UTC+0000                                 
0xa0589bd0 csrss.exe               436    428     12      662      0      0 2026-04-14 08:12:38 UTC+0000                                 
0xa05c6040 wininit.exe             512    428      4       81      0      0 2026-04-14 08:12:39 UTC+0000                                 
0xa05d76d0 services.exe            624    512    111      302      0      0 2026-04-14 08:12:39 UTC+0000                                 
0xa05df040 lsass.exe               632    512     16      735      0      0 2026-04-14 08:12:39 UTC+0000                                 
0xa1234040 svchost.exe             728    624     22      482      0      0 2026-04-14 08:12:41 UTC+0000                                 
0xa2567040 explorer.exe           2144   1932     85     1230      1      0 2026-04-14 08:14:02 UTC+0000                                 
0xa4b32110 malware_payload.exe    3132   2144      5      155      1      0 2026-04-14 09:22:15 UTC+0000                                 `,
    
    'netscan': `Offset(V)          Proto    Local Address                  Foreign Address                State            Pid      Owner          Created
------------------ -------- ------------------------------ ------------------------------ -------------- -------- -------------- ------------------------------
0xaf3a1c80         TCPv4    0.0.0.0:135                    0.0.0.0:0                      LISTENING        728      svchost.exe    2026-04-14 08:12:41 UTC
0xaf3b7c80         TCPv4    0.0.0.0:445                    0.0.0.0:0                      LISTENING          4      System         2026-04-14 08:12:43 UTC
0xbf1a5b80         TCPv4    192.168.1.100:49215            104.21.44.12:443               ESTABLISHED     2144      explorer.exe   2026-04-14 08:15:22 UTC
0xcf1b5c80         TCPv4    192.168.1.100:55555            185.15.55.22:4444              ESTABLISHED     3132      malware_payloa 2026-04-14 09:23:45 UTC`,
    
    'malfind': `Process: malware_payload.exe Pid: 3132 Address: 0x240000
Vad Tag: VadS Protection: PAGE_EXECUTE_READWRITE
Flags: CommitCharge: 2, MemCommit: 1, PrivateMemory: 1, Protection: 6

0x00240000  4d 5a 90 00 03 00 00 00 04 00 00 00 ff ff 00 00   MZ..............
0x00240010  b8 00 00 00 00 00 00 00 40 00 00 00 00 00 00 00   ........@.......
0x00240020  00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00   ................
0x00240030  00 00 00 00 00 00 00 00 00 00 00 00 80 00 00 00   ................

[!] Suspicious allocated memory with PAGE_EXECUTE_READWRITE permissions found. Possible hollowed process or injected shellcode.`
};

window.initMemoryForensics = function() {
    const pluginItems = document.querySelectorAll('#plugin-list li');
    const runBtn = document.getElementById('run-plugin-btn');
    const terminalOutput = document.getElementById('volatility-output');

    let selectedPlugin = 'pslist'; // default

    pluginItems.forEach(item => {
        item.addEventListener('click', () => {
            pluginItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            selectedPlugin = item.getAttribute('data-plugin');
        });
    });

    if(!runBtn) return;

    runBtn.addEventListener('click', () => {
        // clear terminal
        terminalOutput.innerHTML = `<div class="terminal-line typing">Executing vol.py windows.${selectedPlugin} against memdump.vmem...</div>`;
        
        // simulate processing time
        setTimeout(() => {
            terminalOutput.innerHTML = `
                <div class="terminal-line" style="color: #0ff;">Volatility 3 Framework 2.4.1</div>
                <div class="terminal-line">Progress:  100.00%           PDB scanning finished                        </div>
                <div class="terminal-line" style="margin-top: 10px;">${MOCK_OUTPUTS[selectedPlugin] || 'Plugin output mock not found'}</div>
            `;

            if(window.logActivity) window.logActivity(`Executed Volatility plugin: ${selectedPlugin}`);

        }, 1500); // 1.5s fake delay
    });
}
