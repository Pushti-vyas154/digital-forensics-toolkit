#!/usr/bin/env python3
"""
Volatility Automation Wrapper
-----------------------------
This script demonstrates how to automate the Volatility 3 framework 
to parse a memory dump and save the outputs to JSON/CSV for ingestion
into our DFIR-Hub dashboard.

Prerequisites:
    Ensure vol.py is accessible in your standard system PATH or 
    supply the direct path to VOLATILITY_BIN.

Usage:
    python volatility_automate.py /path/to/memdump.vmem
"""

import subprocess
import sys
import os
import json

VOLATILITY_BIN = "vol.py" # Or "python3 vol.py" depending on your env setup
PLUGINS_TO_RUN = ["windows.pslist.PsList", "windows.netscan.NetScan", "windows.malfind.Malfind"]

def run_volatility_plugin(memory_dump, plugin):
    """
    Executes a single Volatility plugin and attempts to capture output.
    """
    print(f"[*] Executing Volatility plugin: {plugin}")
    
    # Example command: vol.py -f memdump.vmem windows.pslist
    cmd = [VOLATILITY_BIN, "-f", memory_dump, plugin]
    
    try:
        # Run process, redirect stdout to capture data
        result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        
        if result.returncode != 0:
            return {"error": result.stderr}
            
        return {"output": result.stdout}
        
    except FileNotFoundError:
        return {"error": f"Volatility executable '{VOLATILITY_BIN}' not found. Please ensure it is installed."}
    except Exception as e:
        return {"error": str(e)}

def automate_analysis(memory_dump):
    """
    Runs an automated suite of Volatility plugins against the dump.
    """
    if not os.path.exists(memory_dump):
        print(f"[!] Error: Memory dump {memory_dump} does not exist.")
        sys.exit(1)

    compiled_results = {}
    
    for plugin in PLUGINS_TO_RUN:
        plugin_name = plugin.split(".")[-1]
        results = run_volatility_plugin(memory_dump, plugin)
        
        # Save raw output to a file for review
        output_file = f"{plugin_name}_results.txt"
        with open(output_file, "w") as f:
            if "error" in results:
                f.write(f"ERROR: {results['error']}")
            else:
                f.write(results["output"])
                
        compiled_results[plugin_name] = "Success" if "error" not in results else "Error"
        print(f"  -> Saved output to {output_file}")

    # Generate a final summary JSON (Simulated ingest format for Dashboard)
    summary_path = "memory_analysis_summary.json"
    with open(summary_path, "w") as f:
        json.dump({
            "target": memory_dump,
            "plugins_executed": compiled_results,
            "status": "Analysis Complete"
        }, f, indent=4)
        
    print(f"\n[*] Automated Memory Analysis Complete. Summary saved to {summary_path}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python volatility_automate.py <memory_dump>")
        sys.exit(1)

    target_dump = sys.argv[1]
    print(f"--- VOLATILITY DFIR AUTOMATION ---")
    print(f"Target: {target_dump}")
    automate_analysis(target_dump)
