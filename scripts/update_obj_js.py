import json
import re

with open('pokemon_data.json', 'r', encoding='utf-8') as f:
    pokemon_data = {item['number']: item for item in json.load(f)}

with open('js/obj.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Update constructor to include img and description
text = re.sub(
    r'class Pokemon \{\n(\s+)constructor\(name, number, type, height, weight, category, weaknesses\) \{\n(.*?)\n\1\}\n',
    r'class Pokemon {\n\1constructor(name, number, type, height, weight, category, weaknesses, img, description) {\n\1    this.name = name;\n\1    this.number = number;\n\1    this.type = type;\n\1    this.height = height;\n\1    this.weight = weight;\n\1    this.category = category;\n\1    this.weaknesses = weaknesses;\n\1    this.img = img;\n\1    this.description = description;\n\1}\n',
    text,
    count=1,
    flags=re.S
)

# Replace new Pokemon initializers with img and description from json
pattern = re.compile(r'new Pokemon\((".*?"),\s*(\d+),\s*(".*?"),\s*([\d.]+),\s*([\d.]+),\s*(".*?"),\s*(\[.*?\])\)', re.S)

used_count = 0

def repl(match):
    global used_count
    name = match.group(1)
    number = int(match.group(2))
    type_ = match.group(3)
    height = match.group(4)
    weight = match.group(5)
    category = match.group(6)
    weaknesses = match.group(7)
    if number not in pokemon_data:
        return match.group(0)
    item = pokemon_data[number]
    img = json.dumps(item['image'], ensure_ascii=False)
    description = json.dumps(item['description'], ensure_ascii=False)
    used_count += 1
    return f'new Pokemon({name}, {number}, {type_}, {height}, {weight}, {category}, {weaknesses}, {img}, {description})'

text, subs = pattern.subn(repl, text)

if subs != len(pokemon_data):
    raise ValueError(f'Expected {len(pokemon_data)} replacements, got {subs}')

# Update render template to use pokemon.img and pokemon.description
text = text.replace(
    '                <img src="https://bulma.io/assets/images/placeholders/1280x960.png" alt="Placeholder image" />',
    '                <img src="' + '" + pokemon.img + "' + '" alt="' + '" + pokemon.name + "' + ' image" />'
)
text = text.replace(
    '              <div class="content">' +
    "                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec" +
    '                iaculis mauris. <a>@bulmaio</a>. <a href="#">#css</a>' +
    '                <a href="#">#responsive</a>' +
    '              </div>',
    '              <div class="content">' +
    '                ' + '" + pokemon.description + "' +
    '              </div>'
)

with open('js/obj.js', 'w', encoding='utf-8') as f:
    f.write(text)

print(f'Updated js/obj.js with {subs} pokemon entries')
