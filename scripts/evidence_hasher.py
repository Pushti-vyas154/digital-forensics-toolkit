#!/usr/bin/env python3
"""
Evidence Hasher & Chain of Custody Logger
-----------------------------------------
This script takes a file or physical drive path, calculates its MD5, 
SHA1, and SHA256 hashes, and outputs the result in a JSON format suitable 
for a verifiable Chain of Custody ledger.

Usage: 
    python evidence_hasher.py /path/to/evidence.dd
"""

import hashlib
import sys
import os
import json
from datetime import datetime, timezone

def hash_file(file_path):
    """
    Calculates MD5, SHA1, and SHA256 hashes of a file using block reading 
    to handle massive files efficiently (e.g. 500GB raw images).
    """
    if not os.path.exists(file_path):
        return {"error": f"File not found: {file_path}"}

    # Initialize hashers
    md5_hash = hashlib.md5()
    sha1_hash = hashlib.sha1()
    sha256_hash = hashlib.sha256()

    file_size = os.path.getsize(file_path)
    
    try:
        # Read in 4MB chunks to prevent memory overload
        with open(file_path, "rb") as f:
            for byte_block in iter(lambda: f.read(4096 * 1024), b""):
                md5_hash.update(byte_block)
                sha1_hash.update(byte_block)
                sha256_hash.update(byte_block)

        return {
            "file": os.path.basename(file_path),
            "size_bytes": file_size,
            "hashes": {
                "MD5": md5_hash.hexdigest(),
                "SHA1": sha1_hash.hexdigest(),
                "SHA256": sha256_hash.hexdigest()
            },
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
    except PermissionError:
        return {"error": "Permission denied. Please run as Administrator/root to hash physical drives."}
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python evidence_hasher.py <target_file>")
        sys.exit(1)

    target = sys.argv[1]
    print(f"[*] Starting hash calculation for: {target}")
    print("[*] (This may take a while for large evidence files...)")
    
    result = hash_file(target)
    
    print("\n--- CHAIN OF CUSTODY VERIFICATION ---")
    print(json.dumps(result, indent=4))
