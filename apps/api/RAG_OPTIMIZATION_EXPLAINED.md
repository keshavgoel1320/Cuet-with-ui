# How We Fixed the CUET-RAG Pipeline
*A simple explanation of the architectural shift from hardcoded fixes to generalized conceptual intelligence.*

When the system was previously getting confused and saying a "Set" was a "Curve", the problem wasn't that the AI was "dumb"—it was **Parametric Knowledge Bleed**. The AI was using its own general training data instead of strictly following the NCERT textbook we provided.

Here is the final, generalized solution we implemented:

## 1. Concept-Aware Chunking (Subheading Splitting)
**The Problem:** Standard RAG often cuts text by page or character count. This meant a single "chunk" could contain two different concepts, causing the AI to blur them together.
**The Fix:** We updated `loader.py` to recognize **subheadings**. Instead of slicing by page, the system now creates a new chunk whenever it sees a title (e.g., "3.1 BUDGET SET"). This ensures that each piece of information the AI reads is "conceptually pure."

## 2. Word-Overlap Concept Filter
**The Problem:** Semantic search is "forgiving." If you ask for a "Set," it might think a "Curve" is similar enough to include in the context.
**The Fix:** We added a **Word-Aware Filter** in `retrieval.py`. Before the AI reads anything, the system extracts the core words of your query (e.g., "production", "possibility", "set"). It then scans the retrieved chunks and throws away any that don't contain at least 2 of these major words. This stops irrelevant concepts from ever reaching the AI.

## 3. Conceptual Identity Guardrails
**The Problem:** Hardcoding specific words like "don't say curve" only works for one question. We needed a fix that works for all of economics.
**The Fix:** In `reasoning.py`, we implemented generic **Structural Rules**. We taught the AI to recognize the difference between a **Set (an Area)** and a **Curve/Frontier (a Boundary Line)**. Now, whether you ask about a "Budget Set" or a "Production Set," the AI uses its own economic logic to keep the two distinct without any hardcoding.

## 4. Synthesis & Vocabulary Strictness 
**The Problem:** Strict word filters often prevented the AI from defining concepts if the textbook used slightly different phrasing.
**The Fix:** We optimized the prompts to prioritize **Synthesis**. The AI is now instructed: *"If the context describes the properties but doesn't use the exact term, you MUST synthesize the definition."* This allows for natural, accurate answers while still preventing the AI from importing "hallucinated" terminology from outside the textbook.

## 5. CUET-Optimized Brevity
**The Fix:** To make the system perfectly suited for the CUET exam, we tightened the word counts. Most answers are now optimized for **~30-40 words** with punchy one-liner bullets, making them easy to memorize and use for quick-fire exam points.

---
### The Result
We moved from a "patch-work" model with hardcoded replacements to a **Generalized Cognitive Engine**. The system no longer needs to be "told" not to confuse PPS and PPF—it now understands the structural difference between an economic "Set" and an economic "Limit" and applies that intelligence universally across the entire curriculum.
