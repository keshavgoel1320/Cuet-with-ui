from openai import OpenAI
import sys

client = OpenAI(
    api_key="csk-5f8mkmrvwtcemthk9whjvdjc892ydhnyxn8m96vdf2e6cnht",
    base_url="https://api.cerebras.ai/v1"
)

models_to_test = [
    "llama-3.3-70b",
    "llama3.3-70b",
    "llama3.1-8b",
    "llama-3.1-8b",
    "llama3.1-70b",
    "llama-3.1-70b",
    "gpt-oss-120b"
]

print("Testing models against Cerebras API...")
for model_id in models_to_test:
    try:
        resp = client.chat.completions.create(
            model=model_id,
            messages=[{"role": "user", "content": "hello"}],
            max_completion_tokens=5
        )
        print(f"✅ {model_id}: SUCCESS")
    except Exception as e:
        print(f"❌ {model_id}: FAILED ({e})")
