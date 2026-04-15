# 🔍 Digital Forensics Toolkit

A professional-grade Digital Forensics web platform integrating disk analysis, memory forensics, and rigorous chain-of-custody tracking.


## 📖 Overview
The **Digital Forensics Toolkit** is a comprehensive, centralized platform designed for cybersecurity professionals and forensic investigators. It streamlines the complex workflows associated with digital evidence acquisition, analysis, and reporting while maintaining strict adherence to legal and procedural standards.

## ✨ Features
- **💾 Disk Forensics**: Interface and modules for handling disk images, leveraging methodologies from tools like Autopsy and The Sleuth Kit.
- **🧠 Memory Forensics**: Automated memory dump analysis utilizing Python-backed Volatility scripting.
- **📥 Evidence Acquisition**: Secure and verified acquisition workflows mirroring industry standards (e.g., FTK Imager).
- **🔗 Chain of Custody**: Cryptographically secure logging to ensure evidence integrity from seizure to courtroom presentation.
- **#️⃣ Automated Hashing**: Python scripts for rapid SHA-256/MD5 hashing to easily verify data hasn't been tampered with.

## 🛠️ Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (Modular ES6 architecture)
- **Backend & Automation Scripts**: Python 3.x
- **Key Modules**: `evidence_hasher.py`, `volatility_automate.py`

## 📂 Project Structure
```text
📦 digital-forensics-toolkit
├── 📄 index.html             # Main Dashboard UI
├── 📁 css
│   └── 📄 style.css          # Professional dashboard styling
├── 📁 js
│   ├── 📄 app.js             # Main application logic
│   └── 📁 modules            # Specialized forensic modules
│       ├── 📄 acquisition.js
│       ├── 📄 chainOfCustody.js
│       ├── 📄 diskForensics.js
│       └── 📄 memoryForensics.js
└── 📁 scripts                # Python automation scripts
    ├── 📄 evidence_hasher.py
    └── 📄 volatility_automate.py
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Edge, Chrome, Firefox, etc.)
- Python 3.8+ (for executing the background automation scripts)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Pushti-vyas154/digital-forensics-toolkit.git
   ```
2. Navigate to the project directory:
   ```bash
   cd digital-forensics-toolkit
   ```
3. Open `index.html` in your browser to view and interact with the dashboard.

### Running Python Automations
To verify evidence integrity using the hasher:
```bash
python scripts/evidence_hasher.py 
```
*(You may need to provide specific flags like `--file` depending on how you configured the script)*

To run automated memory analysis:
```bash
python scripts/volatility_automate.py 
```

## 🛡️ Best Practices & Compliance
This toolkit was built with strict adherence to standard digital forensics principles:
- **Read-Only**: Never modify the original evidence. Always work on copies.
- **Integrity**: Always compute and compare cryptographic hashes prior to and after acquisition.
- **Accountability**: Document every action meticulously in the Chain of Custody module.

## 👨‍💻 Author
**Pushti Vyas** 
- GitHub: [@Pushti-vyas154](https://github.com/Pushti-vyas154)

## 📄 License
This project is licensed under the MIT License.
