import urllib.request
import json

API_KEY = "csk-5f8mkmrvwtcemthk9whjvdjc892ydhnyxn8m96vdf2e6cnht"
url = "https://api.cerebras.ai/v1/models"
req = urllib.request.Request(url, headers={"Authorization": f"Bearer {API_KEY}"})
try:
    with urllib.request.urlopen(req) as response:
        print(response.status)
        print(response.read().decode('utf-8'))
except Exception as e:
    print(e)
