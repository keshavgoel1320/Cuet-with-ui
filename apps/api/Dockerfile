# ═══════════════════════════════════════════════════════
#  FastAPI RAG Server — Docker build
# ═══════════════════════════════════════════════════════

FROM python:3.13-slim

WORKDIR /app

# System dependencies for FAISS CPU
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Install uv (fast Python package manager)
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv

# Install Python dependencies (cached layer)
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev

# Pre-download the embedding model during build so it's baked into the image
# (avoids ~400MB download on first request at runtime)
# Done BEFORE copying application code so Docker caches this heavy layer!
RUN uv run python -c "from sentence_transformers import SentenceTransformer; SentenceTransformer('BAAI/bge-base-en-v1.5')"

# Copy application code
COPY . .

# Unbuffered stdout so print() shows up in `docker compose logs` immediately
ENV PYTHONUNBUFFERED=1

EXPOSE 8001

# Use 2 workers for the 4GB droplet; adjust if scaling up
CMD ["uv", "run", "uvicorn", "api_server:app", "--host", "0.0.0.0", "--port", "8001", "--workers", "2"]
