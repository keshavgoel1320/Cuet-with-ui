#!/bin/bash

# Find all PDFs in the data/books directory
PDF_DIR="../../data/books"
LOG_FILE="batch_ingest.log"

echo "Starting batch ingestion at $(date)" | tee -a "$LOG_FILE"
echo "Found $(find "$PDF_DIR" -name "*.pdf" | wc -l | tr -d ' ') PDFs to process." | tee -a "$LOG_FILE"
echo "----------------------------------------" | tee -a "$LOG_FILE"

# Set local cache to avoid macOS permissions issue on ~/.cache/uv
export UV_CACHE_DIR="$PWD/.uv_cache"

# Run the optimized phased execution pipeline
echo "[$(date +'%H:%M:%S')] Executing Phased Pipeline via batch_run.py" | tee -a "$LOG_FILE"
if uv run python batch_run.py "$PDF_DIR" "../../data/artifacts/output" >> "$LOG_FILE" 2>&1; then
    echo "[$(date +'%H:%M:%S')] ✅ Pipeline execution finished successfully." | tee -a "$LOG_FILE"
else
    echo "[$(date +'%H:%M:%S')] ❌ Pipeline encountered an error (Check log for details)" | tee -a "$LOG_FILE"
fi

echo "Batch ingestion completed at $(date)" | tee -a "$LOG_FILE"
