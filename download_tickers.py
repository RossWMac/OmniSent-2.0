import urllib.request
import json
import os

url = "https://raw.githubusercontent.com/rreichel3/US-Stock-Symbols/main/all/all_tickers.txt"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
html = urllib.request.urlopen(req).read().decode('utf-8')
tickers = [t.strip() for t in html.split('\n') if t.strip()]

os.makedirs('src/assets', exist_ok=True)
with open('src/assets/all_tickers.json', 'w') as f:
    json.dump(tickers, f)
print("Saved", len(tickers), "tickers to src/assets/all_tickers.json")
