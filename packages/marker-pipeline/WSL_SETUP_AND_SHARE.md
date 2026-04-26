# WSL Setup And Sharing Notes

This project is intended to run on Ubuntu WSL. The Windows virtualenv path was not reliable for Marker, so the working setup uses:

```text
project files on Windows drive
runtime venv on native WSL filesystem
```

## Recommended Layout

Project files:

```text
/mnt/c/Users/<user>/Desktop/Marker Pipeline
```

WSL virtualenv:

```text
/home/<user>/.venvs/marker-pipeline
```

## Base Setup

From Ubuntu WSL:

```bash
cd /mnt/c/Users/<user>/Desktop/'Marker Pipeline'
UV_PROJECT_ENVIRONMENT=/home/<user>/.venvs/marker-pipeline uv sync --python 3.12
```

## GPU Fix

The default Torch pulled by the dependency graph may not match the local NVIDIA driver. On the working machine, the fix was:

```bash
UV_HTTP_TIMEOUT=300 ~/.local/bin/uv pip install \
  --python /home/<user>/.venvs/marker-pipeline/bin/python \
  --index-url https://download.pytorch.org/whl/cu126 \
  torch==2.7.1
```

Verify GPU:

```bash
/home/<user>/.venvs/marker-pipeline/bin/python - <<'PY'
import torch
print(torch.__version__)
print(torch.cuda.is_available())
print(torch.cuda.get_device_name(0) if torch.cuda.is_available() else "no gpu")
PY
```

## ADC For Vertex AI

The enrichment step uses Vertex AI Gemini through ADC, not API keys.

On Windows:

```powershell
gcloud auth application-default login --scopes="https://www.googleapis.com/auth/cloud-platform"
```

From WSL, use the Windows ADC file:

```bash
export GOOGLE_APPLICATION_CREDENTIALS=/mnt/c/Users/<user>/AppData/Roaming/gcloud/application_default_credentials.json
```

## Run

```bash
cd /mnt/c/Users/<user>/Desktop/'Marker Pipeline'
GOOGLE_APPLICATION_CREDENTIALS=/mnt/c/Users/<user>/AppData/Roaming/gcloud/application_default_credentials.json \
  /home/<user>/.venvs/marker-pipeline/bin/python -u run.py input_files/<book>.pdf
```

## Validate

```bash
/home/<user>/.venvs/marker-pipeline/bin/python validate.py <book_slug>
```

## What Is Included In This Share Bundle

- Source files for ingestion, embedding, validation, and orchestration
- Handoff docs for the downstream RAG consumer
- Sample completed outputs for processed books

This bundle does not need to include a WSL virtualenv. Teammates should recreate the venv locally using the commands above.
