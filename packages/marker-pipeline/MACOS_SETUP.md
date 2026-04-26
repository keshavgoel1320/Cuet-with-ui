# macOS Setup Guide (Marker Pipeline)

Your friend configured this pipeline specifically for WSL (Windows Subsystem for Linux), which requires a few workarounds for the virtual environment path, CUDA (Nvidia GPU) installations, and Windows-to-Linux Google Cloud credential sharing.

On macOS (especially Apple Silicon M1/M2/M3), the setup is actually **much simpler and cleaner**. macOS is Unix-based and supports PyTorch natively out of the box via Metal Performance Shaders (MPS).

Here is how to set up and run the pipeline on your Mac.

## 1. Virtual Environment & Dependencies

You do not need the `UV_PROJECT_ENVIRONMENT` trick. You can just let `uv` build the virtual environment (`.venv`) natively inside the directory. Also, we use the `UV_CACHE_DIR` override to avoid a cache collision error that you currently have on your machine.

Open your terminal and run:

```bash
cd packages/marker-pipeline
UV_CACHE_DIR=/tmp/uv_cache uv sync --python 3.12
```

> [!NOTE]
> **No Custom PyTorch Required:** You do not need to run the custom `torch==2.7.1` install script from the WSL guide. The default PyTorch installed by `uv sync` automatically includes support for macOS hardware acceleration (MPS), so it will automatically run fast on your Mac!

## 2. Google Cloud Authentication

Since you are running everything natively on macOS, you do not need to pass `GOOGLE_APPLICATION_CREDENTIALS` from a Windows drive. 

Just log in directly via the Google Cloud CLI. (If you don't have `gcloud` installed, you can install it using Homebrew first: `brew install --cask google-cloud-sdk`):

```bash
gcloud auth application-default login --scopes="https://www.googleapis.com/auth/cloud-platform"
```

*This will open a browser window for you to log in. Once completed, your credentials are saved to `~/.config/gcloud/application_default_credentials.json`, which the Vertex AI Gemini SDK will automatically find.*

## 3. Running the Pipeline

You can now run the ingestion script exactly like any other Python script:

```bash
cd packages/marker-pipeline
UV_CACHE_DIR=/tmp/uv_cache uv run python run.py input_files/<book>.pdf
```

## 4. Validating the Output

```bash
cd packages/marker-pipeline
UV_CACHE_DIR=/tmp/uv_cache uv run python validate.py <book_slug>
```
