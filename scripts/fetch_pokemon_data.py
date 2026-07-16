import json
import urllib.request

BASE_URL = "https://pokeapi.co/api/v2/pokemon/"
SPECIES_URL = "https://pokeapi.co/api/v2/pokemon-species/"

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    'Accept': 'application/json'
}

pokemons = []
for number in range(1, 152):
    try:
        req = urllib.request.Request(f"{BASE_URL}{number}", headers=headers)
        with urllib.request.urlopen(req) as resp:
            data = json.load(resp)
        req2 = urllib.request.Request(f"{SPECIES_URL}{number}", headers=headers)
        with urllib.request.urlopen(req2) as resp:
            species = json.load(resp)

        name = data["name"].capitalize()
        image = data["sprites"]["other"]["official-artwork"]["front_default"] or data["sprites"]["front_default"]
        description_entries = species["flavor_text_entries"]
        description = None
        for entry in description_entries:
            if entry["language"]["name"] == "en":
                description = entry["flavor_text"].replace("\n", " ").replace("\f", " ")
                break
        if not description:
            description = species.get("catch_phrase", "No description available.")

        pokemons.append({
            "number": number,
            "name": name,
            "image": image,
            "description": description
        })
        print(f"Fetched {number}: {name}")
    except Exception as e:
        print(f"Error fetching {number}: {e}")

with open("pokemon_data.json", "w", encoding="utf-8") as f:
    json.dump(pokemons, f, ensure_ascii=False, indent=2)

print("Saved pokemon_data.json")
