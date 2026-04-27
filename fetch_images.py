import urllib.request
import json
import urllib.parse

drivers = ["Kimi Antonelli", "George Russell (racing driver)", "Charles Leclerc", "Lewis Hamilton", "Max Verstappen", "Lando Norris", "Oscar Piastri", "Fernando Alonso"]
urls = {}

for d in drivers:
    query = urllib.parse.quote(d)
    url = f"https://en.wikipedia.org/w/api.php?action=query&titles={query}&prop=pageimages&format=json&pithumbsize=400"
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            pages = data['query']['pages']
            page = list(pages.values())[0]
            if 'thumbnail' in page:
                urls[d] = page['thumbnail']['source']
    except Exception as e:
        print(f"Failed {d}: {e}")

print(json.dumps(urls, indent=2))
