# ocr.py — Image-to-text extraction via OpenRouter Vision API
# ──────────────────────────────────────────────────────
# • extract_text_from_image()  — bytes → cleaned text string
# • extract_text_from_images() — multiple images → single merged text
#
# NOTE: OCR stays on OpenRouter because Cerebras does not offer vision
# models.  The main LLM pipeline uses Cerebras (see llm.py / config.py).
# Zero local compute — all processing runs on OpenRouter's inference servers.

from __future__ import annotations

import base64
import io
import time
from typing import Sequence

from config import OPENROUTER_API_KEY


# ── Vision model config ─────────────────────────────────
VISION_MODEL = "meta-llama/llama-3.2-11b-vision-instruct"
MAX_IMAGE_SIZE_BYTES = 4 * 1024 * 1024  # OpenRouter base64 limit

# Prompt designed to extract ALL text faithfully, preserving tables and
# numbered lists — the exact weak spots of traditional OCR.
EXTRACTION_PROMPT = (
    "Extract ALL text from this image exactly as it appears. "
    "Preserve the original structure including:\n"
    "- Numbered lists (1., 2., 3. etc.)\n"
    "- Table layouts with columns aligned\n"
    "- Headings and sub-headings\n"
    "- Mathematical symbols and formulas\n"
    "- Currency amounts (₹, Rs.)\n\n"
    "**CRITICAL: Do NOT use LaTeX notation.** Do NOT output \\begin, \\end, "
    "\\frac, \\bmatrix, \\text, \\sqrt, or any LaTeX commands. "
    "Use ONLY plain text notation as described below.\n\n"
    "**Special rules for MATHEMATICAL content:**\n"
    "- Matrices: Use bracket notation, e.g. A = [2, 3; 1, 4] for a 2x2 matrix "
    "where semicolons separate rows and commas separate columns.\n"
    "- Superscripts: Use ^ notation, e.g. x^2, A^(-1), e^x\n"
    "- Subscripts: Use _ notation, e.g. a_1, x_n\n"
    "- Fractions: Write as numerator/denominator, e.g. 3/5, (x+1)/(x-1)\n"
    "- Greek letters: Write the name, e.g. theta, pi, sigma, delta\n"
    "- Square roots: Write sqrt(x), e.g. sqrt(9) = 3\n"
    "- Integrals: Write integral(f(x) dx)\n"
    "- Limits: Write lim(x->0) f(x)\n"
    "- Derivatives: Write dy/dx or f'(x)\n"
    "- Determinants: Use |A| notation\n"
    "- Preserve all equals signs, inequality signs, and arrows\n\n"
    "Return ONLY the extracted text, nothing else. "
    "Do NOT add commentary, explanations, or markdown formatting. "
    "If the image contains a table, reproduce it as plain text with "
    "columns separated by spaces or tabs."
)


def _get_client():
    """Create an OpenRouter client instance."""
    from openai import OpenAI

    if not OPENROUTER_API_KEY:
        raise ValueError(
            "Missing OPENROUTER_API_KEY. Set it in your environment before using image input."
        )
    return OpenAI(
        api_key=OPENROUTER_API_KEY,
        base_url="https://openrouter.ai/api/v1"
    )


def _compress_if_needed(image_bytes: bytes) -> tuple[str, str]:
    """
    Ensure the image is under the OpenRouter base64 size limit.

    Returns (base64_string, mime_type).  If the image is already small
    enough, it's returned as-is.  Otherwise it's re-saved as JPEG with
    progressively lower quality until it fits.
    """
    from PIL import Image

    # Detect MIME type from header bytes
    if image_bytes[:4] == b"\x89PNG":
        mime = "image/png"
    elif image_bytes[:2] == b"\xff\xd8":
        mime = "image/jpeg"
    else:
        mime = "image/jpeg"  # default — we'll re-encode anyway if too big

    # If already under limit, encode and return
    b64 = base64.b64encode(image_bytes).decode("ascii")
    if len(image_bytes) <= MAX_IMAGE_SIZE_BYTES:
        return b64, mime

    # Too large — re-encode as JPEG with decreasing quality
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")

    # Also downscale if resolution is extreme
    max_dim = 2048
    if max(img.size) > max_dim:
        ratio = max_dim / max(img.size)
        img = img.resize(
            (int(img.width * ratio), int(img.height * ratio)),
            Image.LANCZOS,
        )

    for quality in (85, 70, 55, 40):
        buf = io.BytesIO()
        img.save(buf, format="JPEG", quality=quality)
        compressed = buf.getvalue()
        if len(compressed) <= MAX_IMAGE_SIZE_BYTES:
            return base64.b64encode(compressed).decode("ascii"), "image/jpeg"

    # Last resort — very low quality
    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=25)
    return base64.b64encode(buf.getvalue()).decode("ascii"), "image/jpeg"


def extract_text_from_image(image_bytes: bytes) -> str:
    """
    Extract text from a single image using OpenRouter Vision API.

    Parameters
    ----------
    image_bytes : bytes
        Raw bytes of a PNG / JPEG / BMP / TIFF image.

    Returns
    -------
    str
        Cleaned, human-readable text extracted from the image.
        Returns an empty string if nothing could be read.
    """
    try:
        b64_data, mime_type = _compress_if_needed(image_bytes)
        data_url = f"data:{mime_type};base64,{b64_data}"

        client = _get_client()

        # Retry with exponential backoff (mirror safe_invoke_llm pattern)
        for attempt in range(1, 4):
            try:
                response = client.chat.completions.create(
                    model=VISION_MODEL,
                    messages=[
                        {
                            "role": "user",
                            "content": [
                                {"type": "text", "text": EXTRACTION_PROMPT},
                                {
                                    "type": "image_url",
                                    "image_url": {"url": data_url},
                                },
                            ],
                        }
                    ],
                    temperature=0.1,  # near-deterministic for faithful extraction
                    max_tokens=2048,
                )
                text = response.choices[0].message.content.strip()
                return text
            except Exception as exc:
                if attempt < 3:
                    wait = 5 * attempt
                    print(f"[OCR] Attempt {attempt} failed ({type(exc).__name__}). Retrying in {wait}s...")
                    time.sleep(wait)
                else:
                    raise

    except Exception as exc:
        print(f"[OCR] Failed to extract text: {type(exc).__name__}: {exc}")
        return ""


def extract_text_from_images(images: Sequence[bytes]) -> str:
    """
    Extract text from multiple images and merge the results.

    Parameters
    ----------
    images : Sequence[bytes]
        List of raw image byte-strings.

    Returns
    -------
    str
        Combined text from all images, separated by headers.
    """
    if not images:
        return ""

    parts: list[str] = []
    for idx, image_bytes in enumerate(images, 1):
        text = extract_text_from_image(image_bytes)
        if text:
            if len(images) > 1:
                parts.append(f"[Image {idx}]\n{text}")
            else:
                parts.append(text)

    return "\n\n".join(parts).strip()
