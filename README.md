# 🔍 Digital Forensics Toolkit

A professional-grade Digital Forensics web platform built for cybersecurity students and investigators. This toolkit brings together the most critical stages of a real-world forensic investigation into one clean, interactive dashboard — from evidence acquisition all the way to final reporting.

---

## 📖 About the Project

Digital forensics is the process of collecting, preserving, analyzing, and presenting digital evidence in a legally acceptable manner. This toolkit was built to simulate and demonstrate that entire workflow.

The project is built as a browser-based dashboard that covers four core pillars of digital forensics:

1. **Evidence Acquisition** — Gathering raw data from a digital source correctly and securely.
2. **Disk Forensics** — Examining file systems, partitions, and deleted files on storage media.
3. **Memory Forensics** — Analyzing live system RAM to uncover running processes, network connections, and hidden artifacts.
4. **Chain of Custody** — Maintaining a tamper-proof log of who accessed the evidence, when, and what was done with it.

---

## ✨ Key Features

### 💾 Disk Forensics
Disk forensics involves examining a storage device (like a hard drive or USB) to find evidence of activity. This module allows investigators to:
- Simulate scanning disk images for file artifacts
- Detect deleted or hidden files
- Analyze file system metadata (file names, timestamps, ownership)

This mirrors how professional tools like **Autopsy** and **The Sleuth Kit** approach disk examination.

### 🧠 Memory Forensics
When a computer is running, sensitive data lives in its RAM — things like passwords, running programs, and network connections that disappear once the machine is switched off. This module:
- Simulates capturing and analyzing a memory dump
- Identifies running processes and open network connections
- Detects suspicious or malicious artifacts hiding in memory

This approach is inspired by the industry-standard **Volatility Framework**.

### 📥 Evidence Acquisition
Before any analysis can begin, evidence must be collected in a forensically sound way — meaning without altering the original data. This module demonstrates:
- The concept of write-blocking (preventing accidental modification)
- Creating verified, bit-for-bit copies of digital media
- Following proper acquisition protocols as used by tools like **FTK Imager**

### 🔗 Chain of Custody
Chain of Custody is the legal backbone of any forensic investigation. Every piece of evidence must be tracked at every step to be admissible in court. This module:
- Logs every action taken on the evidence automatically
- Records timestamps, investigator details, and action descriptions
- Produces a clean, auditable custody trail from seizure to analysis

### #️⃣ Evidence Hashing (Python)
A Python script runs in the background to compute **SHA-256 and MD5 cryptographic hashes** of evidence files. This ensures data integrity — if even one byte of the evidence changes, the hash will be completely different, immediately flagging tampering.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Dashboard structure and layout |
| **CSS3** | Professional, dark-mode forensic UI styling |
| **JavaScript (ES6 Modules)** | Core logic for each forensic module |
| **Python 3** | Automation scripts for hashing and Volatility |

---

## 🛡️ Forensic Principles Followed

This project was built around the core principles that real-world digital forensics demands:

- **Integrity First** — Original evidence is never modified. Hashes are verified before and after acquisition.
- **Full Accountability** — Every action is logged with a timestamp and investigator ID.
- **Methodology** — Follows the standard forensic process: Identification → Acquisition → Analysis → Reporting.
- **Legal Compliance** — Chain of custody documentation ensures findings are court-admissible.

---

## 👩‍💻 Author

**Pushti Vyas**
- GitHub: [@Pushti-vyas154](https://github.com/Pushti-vyas154)
