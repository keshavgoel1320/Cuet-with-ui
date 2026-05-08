"""Lightweight local web UI for the modern CUET RAG pipeline."""

from __future__ import annotations

import base64
import json
import mimetypes
import os
import traceback
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

from config import ARTIFACT_OUTPUT_FOLDER
from rag_pipeline import get_engine


HOST = "0.0.0.0"
PORT = int(os.environ.get("CUET_RAG_PORT", "8000"))
OUTPUT_ROOT = Path(ARTIFACT_OUTPUT_FOLDER).resolve()


HTML = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CUET RAG</title>
  <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/dompurify@3.0.6/dist/purify.min.js"></script>
  <style>
    :root {
      color-scheme: light;
      --bg: #f6f7fb;
      --panel: #ffffff;
      --text: #111827;
      --muted: #4b5563;
      --accent: #0f766e;
      --border: #d1d5db;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Inter, Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
    }
    main {
      max-width: 1180px;
      margin: 0 auto;
      padding: 24px 16px 40px;
    }
    h1, h2, h3, h4 { margin: 0 0 12px; }
    .band {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 16px;
      margin-bottom: 16px;
    }
    textarea, button {
      width: 100%;
      font: inherit;
      border-radius: 6px;
    }
    textarea {
      min-height: 120px;
      padding: 12px;
      border: 1px solid var(--border);
      resize: vertical;
    }
    .input-row {
      display: flex;
      gap: 8px;
      margin-top: 12px;
    }
    .input-row button {
      padding: 12px 16px;
      border: 0;
      cursor: pointer;
      font-weight: 600;
      transition: opacity 0.2s;
    }
    #askBtn {
      background: var(--accent);
      color: white;
      flex: 1;
    }
    #askBtn:disabled { opacity: 0.65; cursor: wait; }
    #imageBtn {
      background: #e0f2fe;
      color: #0369a1;
      flex: 0 0 auto;
      width: auto;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 12px 18px;
      position: relative;
      overflow: hidden;
    }
    #imageBtn:hover { background: #bae6fd; }
    #imageInput {
      position: absolute;
      inset: 0;
      opacity: 0;
      cursor: pointer;
      font-size: 0;
    }

    /* ── Mobile responsiveness ── */
    @media (max-width: 768px) {
      main {
        padding: 12px 10px 24px;
      }
      h1 {
        font-size: 1.4rem;
        margin-bottom: 8px;
      }
      .band {
        padding: 12px;
        margin-bottom: 12px;
        border-radius: 8px;
      }
      textarea {
        min-height: 80px;
        font-size: 16px; /* prevent iOS zoom */
      }
      .input-row {
        flex-direction: column;
      }
      .input-row button {
        width: 100%;
        padding: 14px;
      }
    }

    /* ── Image preview strip ── */
    #previewStrip {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 10px;
    }
    #previewStrip:empty { display: none; }
    .preview-card {
      position: relative;
      width: 90px;
      height: 90px;
      border-radius: 8px;
      overflow: hidden;
      border: 2px solid var(--border);
      background: #f1f5f9;
      transition: border-color 0.2s;
    }
    .preview-card:hover { border-color: var(--accent); }
    .preview-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      border: none;
      border-radius: 0;
      margin: 0;
    }
    .preview-card .remove-btn {
      position: absolute;
      top: 2px;
      right: 2px;
      background: rgba(0,0,0,0.6);
      color: white;
      border: none;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      font-size: 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      margin: 0;
      line-height: 1;
    }
    .preview-card .remove-btn:hover { background: rgba(220,38,38,0.8); }

    /* ── OCR extracted text display ── */
    .ocr-block {
      background: #fffbeb;
      border: 1px solid #fbbf24;
      border-left: 3px solid #f59e0b;
      border-radius: 6px;
      padding: 14px 16px;
      margin-top: 12px;
    }
    .ocr-block summary {
      cursor: pointer;
      font-weight: 600;
      color: #92400e;
      font-size: 0.95rem;
    }
    .ocr-block pre {
      margin: 8px 0 0;
      white-space: pre-wrap;
      font-size: 0.9rem;
      line-height: 1.6;
      background: transparent;
      border: none;
      padding: 0;
      color: #78350f;
    }

    .meta {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 12px;
      margin-top: 12px;
    }
    .metaItem {
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 10px 12px;
      background: #fbfdff;
    }
    .traceBlock {
      margin-top: 12px;
      border-top: 1px solid var(--border);
      padding-top: 12px;
    }
    .answer {
      line-height: 1.7;
      overflow-x: auto;
    }
    .answer strong { color: var(--accent); }
    .answer p { margin: 6px 0; }
    .answer ul, .answer ol { padding-left: 20px; margin: 6px 0; }
    .answer li { margin-bottom: 4px; }
    .answer h2, .answer h3 { margin-top: 12px; font-size: 1.05rem; }
    .answer table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
      font-size: 0.95rem;
    }
    .answer th, .answer td {
      border: 1px solid var(--border);
      padding: 10px 14px;
      text-align: left;
    }
    .answer th {
      background: #f1f5f9;
      font-weight: 600;
      color: #334155;
    }
    .chunkText, pre {
      white-space: pre-wrap;
      overflow-x: auto;
      line-height: 1.6;
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 12px;
    }
    .chunkText {
      font-size: 0.9rem;
    }
    img {
      width: 100%;
      height: auto;
      display: block;
      border-radius: 6px;
      border: 1px solid var(--border);
      margin-top: 8px;
    }
    .muted { color: var(--muted); }
    .small { font-size: 0.92rem; }
    .badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 12px;
      font-size: 0.82rem;
      font-weight: 600;
      background: #e0f2fe;
      color: #0369a1;
      margin-left: 8px;
      vertical-align: middle;
    }
    .badge.image-badge {
      background: #fef3c7;
      color: #92400e;
    }

    /* ── Styled dark boxes for formula / calculation / journal ── */
    .styled-block {
      position: relative;
      background: #1e1e2e;
      color: #cdd6f4;
      border-radius: 10px;
      padding: 16px 48px 16px 18px;
      margin: 14px 0;
      font-family: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Consolas', monospace;
      font-size: 0.92rem;
      line-height: 1.7;
      white-space: pre-wrap;
      overflow-x: auto;
    }
    .styled-block .block-label {
      position: absolute;
      top: 8px;
      left: 12px;
      font-size: 0.65rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #7f849c;
      font-weight: 600;
    }
    .styled-block .copy-btn {
      position: absolute;
      top: 8px;
      right: 10px;
      background: transparent;
      border: none;
      color: #7f849c;
      cursor: pointer;
      padding: 4px 6px;
      margin: 0;
      width: auto;
      font-size: 1.05rem;
      line-height: 1;
      border-radius: 4px;
      transition: color 0.2s, background 0.2s;
    }
    .styled-block .copy-btn:hover {
      color: #cdd6f4;
      background: rgba(255,255,255,0.08);
    }
    .styled-block .copy-btn.copied {
      color: #a6e3a1;
    }
    .styled-block .block-content {
      margin-top: 6px;
    }
    .styled-block.formula-box { border-left: 3px solid #89b4fa; }
    .styled-block.calculation-box { border-left: 3px solid #f9e2af; }
    .styled-block.journal-box { border-left: 3px solid #a6e3a1; }
  </style>
</head>
<body>
  <main>
    <section class="band">
      <h1>CUET RAG</h1>
      <p class="muted">Artifact-backed retrieval with dual query rewrites, confidence scoring, refinement, and element-aware source rendering.</p>
      <textarea id="query" placeholder="Ask about debentures, schedule III classification, comparative statements, forfeiture, or anything from the loaded books. You can also attach images of textbook pages or handwritten questions."></textarea>
      <div id="previewStrip"></div>
      <div class="input-row">
        <button id="imageBtn">
          &#128247; Attach Images
          <input type="file" id="imageInput" accept="image/*" multiple>
        </button>
        <button id="askBtn">Ask</button>
      </div>
    </section>
    <section id="status" class="band muted">Ready.</section>
    <section id="result"></section>
  </main>
  <script>
    const btn = document.getElementById('askBtn');
    const queryBox = document.getElementById('query');
    const statusBox = document.getElementById('status');
    const resultBox = document.getElementById('result');
    const imageInput = document.getElementById('imageInput');
    const previewStrip = document.getElementById('previewStrip');

    // ── Image file management ──
    let selectedFiles = [];

    imageInput.addEventListener('change', () => {
      const newFiles = Array.from(imageInput.files);
      selectedFiles = selectedFiles.concat(newFiles);
      imageInput.value = '';  // reset so same file can be re-added
      renderPreviews();
    });

    function removeFile(index) {
      selectedFiles.splice(index, 1);
      renderPreviews();
    }

    function renderPreviews() {
      previewStrip.innerHTML = '';
      selectedFiles.forEach((file, idx) => {
        const card = document.createElement('div');
        card.className = 'preview-card';

        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.alt = file.name;

        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-btn';
        removeBtn.innerHTML = '&times;';
        removeBtn.title = 'Remove';
        removeBtn.onclick = (e) => { e.stopPropagation(); removeFile(idx); };

        card.appendChild(img);
        card.appendChild(removeBtn);
        previewStrip.appendChild(card);
      });
    }

    // ── Helpers ──

    function escapeHtml(text) {
      return String(text ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
    }

    function renderElement(source, element) {
      const type = element.type || 'element';
      const title = `${type} · ${element.elem_id || ''}`;
      if (type === 'figure' && element.relative_file_path) {
        const url = `/artifact/${encodeURIComponent(source.book_slug)}/${element.relative_file_path.split('/').map(encodeURIComponent).join('/')}`;
        return `
          <div class="traceBlock">
            <h4>${escapeHtml(title)}</h4>
            ${element.caption ? `<p class="small muted">${escapeHtml(element.caption)}</p>` : ''}
            <img src="${url}" alt="${escapeHtml(element.caption || title)}">
          </div>
        `;
      }
      return `
        <div class="traceBlock">
          <h4>${escapeHtml(title)}</h4>
          <pre>${escapeHtml(element.raw_content || '')}</pre>
        </div>
      `;
    }

    function renderSource(source) {
      const elements = (source.elements || []).map((element) => renderElement(source, element)).join('');
      return `
        <section class="band">
          <h3>${escapeHtml(source.book_slug)} · ${escapeHtml(source.page_label)}</h3>
          <p class="muted small">${escapeHtml(source.heading || 'No heading')}</p>
          <div class="meta">
            <div class="metaItem"><strong>Combined</strong><br>${source.combined_score.toFixed(3)}</div>
            <div class="metaItem"><strong>Semantic</strong><br>${source.semantic_score.toFixed(3)}</div>
            <div class="metaItem"><strong>Lexical</strong><br>${source.lexical_score.toFixed(3)}</div>
            <div class="metaItem"><strong>Elements</strong><br>${(source.elements || []).map((el) => el.type).join(', ') || 'None'}</div>
          </div>
          <div class="traceBlock">
            <h4>Chunk text</h4>
            <div class="chunkText">${escapeHtml(source.text)}</div>
          </div>
          ${elements}
        </section>
      `;
    }

    function renderRewriteTrace(item) {
      return `
        <section class="band">
          <h3>${escapeHtml(item.rewrite)}</h3>
          <div class="meta">
            <div class="metaItem"><strong>Iteration</strong><br>${item.iteration}</div>
            <div class="metaItem"><strong>Confidence</strong><br>${item.confidence.toFixed(3)}</div>
            <div class="metaItem"><strong>Retrieval</strong><br>${item.retrieval_confidence.toFixed(3)}</div>
            <div class="metaItem"><strong>Support</strong><br>${item.answer_support_confidence.toFixed(3)}</div>
          </div>
          <div class="traceBlock">
            <h4>Chunks considered</h4>
            ${(item.chunks || []).map((chunk) => `
              <div class="metaItem" style="margin-bottom:8px;">
                <strong>${escapeHtml(chunk.book_slug)} · ${escapeHtml(chunk.page_label)}</strong><br>
                <span class="small muted">${escapeHtml(chunk.heading || 'No heading')}</span><br>
                combined ${chunk.combined_score.toFixed(3)} · semantic ${chunk.semantic_score.toFixed(3)} · lexical ${chunk.lexical_score.toFixed(3)}
              </div>
            `).join('')}
          </div>
          <div class="traceBlock">
            <h4>Citations</h4>
            <pre>${escapeHtml(item.citations || '')}</pre>
          </div>
        </section>
      `;
    }

    function copyBlock(btn) {
      const block = btn.closest('.styled-block');
      const text = block.querySelector('.block-content').textContent;
      navigator.clipboard.writeText(text).then(() => {
        btn.classList.add('copied');
        btn.innerHTML = '&#10003;';
        setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = '&#x2398;'; }, 1500);
      });
    }

    function renderMarkdown(md) {
      try {
        let raw = marked.parse(String(md || ''));
        if (typeof DOMPurify !== 'undefined') {
          raw = DOMPurify.sanitize(raw, { ADD_ATTR: ['onclick'] });
        }
        // Post-process: convert <pre><code class="language-formula|calculation|journal"> into styled dark boxes
        const blockTypes = { formula: 'Formula', calculation: 'Calculation', journal: 'Journal Entry' };
        for (const [lang, label] of Object.entries(blockTypes)) {
          const regex = new RegExp(
            '<pre><code class="language-' + lang + '">(.*?)</code></pre>',
            'gs'
          );
          raw = raw.replace(regex, (match, content) => {
            const decoded = content.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"');
            return '<div class="styled-block ' + lang + '-box">' +
              '<span class="block-label">' + label + '</span>' +
              '<button class="copy-btn" onclick="copyBlock(this)" title="Copy">&#x2398;</button>' +
              '<div class="block-content">' + decoded + '</div>' +
            '</div>';
          });
        }
        return raw;
      } catch (e) {
        return escapeHtml(md);
      }
    }

    function renderResult(data) {
      const typeBadge = data.question_type_label
        ? `<span class="badge">${escapeHtml(data.question_type_label)}</span>`
        : '';
      const imageBadge = data.input_type === 'image'
        ? '<span class="badge image-badge">&#128247; Image input</span>'
        : '';

      // OCR extracted text block (collapsible)
      let ocrBlock = '';
      if (data.ocr_extracted_text) {
        ocrBlock = `
          <details class="ocr-block">
            <summary>&#128269; OCR Extracted Text (click to expand)</summary>
            <pre>${escapeHtml(data.ocr_extracted_text)}</pre>
          </details>
        `;
      }

      resultBox.innerHTML = `
        <section class="band">
          <h2>Answer ${typeBadge} ${imageBadge}</h2>
          ${ocrBlock}
          <div class="answer">${renderMarkdown(data.answer_markdown)}</div>
          <div class="meta">
            <div class="metaItem"><strong>Model</strong><br>${escapeHtml(data.model)}</div>
            <div class="metaItem"><strong>Selected rewrite</strong><br>${escapeHtml(data.selected_rewrite)}</div>
            <div class="metaItem"><strong>Confidence</strong><br>${data.confidence.toFixed(3)}</div>
            <div class="metaItem"><strong>Retrieval score</strong><br>${data.retrieval_confidence.toFixed(3)}</div>
            <div class="metaItem"><strong>Answer support</strong><br>${data.answer_support_confidence.toFixed(3)}</div>
            <div class="metaItem"><strong>Iterations</strong><br>${data.iterations_used}</div>
            <div class="metaItem"><strong>Q-Type</strong><br>${escapeHtml(data.question_type || 'general')}</div>
            <div class="metaItem"><strong>Word target</strong><br>${data.word_target || '—'}</div>
          </div>
        </section>
        <section class="band">
          <h2>Selected citations</h2>
          <pre>${escapeHtml(data.citations || '')}</pre>
        </section>
        <section class="band">
          <h2>Rewrite trace</h2>
          ${(data.rewrites_considered || []).map(renderRewriteTrace).join('')}
        </section>
        <section class="band">
          <h2>Selected source chunks</h2>
          ${(data.sources || []).map(renderSource).join('')}
        </section>
      `;
    }

    // ── Submit handler ──

    btn.addEventListener('click', async () => {
      const query = queryBox.value.trim();
      const hasImages = selectedFiles.length > 0;

      if (!query && !hasImages) return;

      btn.disabled = true;

      if (hasImages) {
        statusBox.textContent = 'Extracting text from images via OCR, then running RAG pipeline...';
      } else {
        statusBox.textContent = 'Running retrieval, answer generation, confidence scoring, and refinement...';
      }
      resultBox.innerHTML = '';

      try {
        let response;

        if (hasImages) {
          // Build multipart form: images as base64 JSON array + optional text query
          const imageDataArray = [];
          for (const file of selectedFiles) {
            const arrayBuf = await file.arrayBuffer();
            const base64 = btoa(
              new Uint8Array(arrayBuf).reduce((data, byte) => data + String.fromCharCode(byte), '')
            );
            imageDataArray.push({
              name: file.name,
              data: base64,
              type: file.type
            });
          }

          response = await fetch('/api/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              query: query || '',
              images: imageDataArray
            })
          });
        } else {
          response = await fetch('/api/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query })
          });
        }

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || 'Request failed');
        }
        statusBox.textContent = 'Done.';
        renderResult(data);

        // Clear images after successful submission
        selectedFiles = [];
        renderPreviews();
      } catch (error) {
        statusBox.textContent = `Error: ${error.message}`;
      } finally {
        btn.disabled = false;
      }
    });
  </script>
</body>
</html>
"""


class AppHandler(BaseHTTPRequestHandler):
    def _send_json(self, payload: dict, status: int = 200) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _send_html(self, html: str) -> None:
        body = html.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        if parsed.path == "/":
            self._send_html(HTML)
            return

        if parsed.path.startswith("/artifact/"):
            _, _, book_slug, *rest = parsed.path.split("/")
            relative_path = unquote("/".join(rest))
            target = (OUTPUT_ROOT / unquote(book_slug) / relative_path).resolve()
            if not str(target).startswith(str(OUTPUT_ROOT)) or not target.exists():
                self.send_error(HTTPStatus.NOT_FOUND, "Artifact not found")
                return
            content_type, _ = mimetypes.guess_type(str(target))
            body = target.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", content_type or "application/octet-stream")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        self.send_error(HTTPStatus.NOT_FOUND, "Not found")

    def do_POST(self) -> None:  # noqa: N802
        if self.path != "/api/ask":
            self.send_error(HTTPStatus.NOT_FOUND, "Not found")
            return

        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length).decode("utf-8")
        try:
            payload = json.loads(raw) if raw else {}
        except json.JSONDecodeError:
            self._send_json({"error": "Invalid JSON body"}, status=400)
            return

        query = str(payload.get("query", "")).strip()
        images_data = payload.get("images") or []

        # ── OCR path: extract text from images ──
        ocr_text = ""
        if images_data:
            try:
                from ocr import extract_text_from_images

                image_bytes_list = []
                for img_obj in images_data:
                    raw_b64 = img_obj.get("data", "")
                    image_bytes_list.append(base64.b64decode(raw_b64))

                ocr_text = extract_text_from_images(image_bytes_list)
            except Exception as exc:
                self._send_json(
                    {"error": f"OCR failed: {exc}"},
                    status=500,
                )
                return

        # ── Build final query ──
        if not query and not ocr_text:
            self._send_json({"error": "Query or image is required"}, status=400)
            return

        # Pass query and image_data separately so the pipeline can:
        # 1. Use a clean query for retrieval (not polluted with numbers/data)
        # 2. Pass full problem data to the LLM for solving
        try:
            result = get_engine().answer_question(
                question=query or "",
                image_data=ocr_text,
            )
        except Exception as exc:  # pragma: no cover - runtime guard
            Path("webapp.error.log").write_text(traceback.format_exc(), encoding="utf-8")
            self._send_json({"error": str(exc)}, status=500)
            return

        # Add OCR metadata to response
        if ocr_text:
            result["ocr_extracted_text"] = ocr_text
            result["input_type"] = "image"
        else:
            result["input_type"] = "text"

        self._send_json(result)

    def log_message(self, format: str, *args) -> None:  # noqa: A003
        return


def main() -> None:
    print("Preloading RAG engine...")
    get_engine()
    server = ThreadingHTTPServer((HOST, PORT), AppHandler)
    print(f"CUET RAG web UI running at http://{HOST}:{PORT}")
    server.serve_forever()


if __name__ == "__main__":
    main()
