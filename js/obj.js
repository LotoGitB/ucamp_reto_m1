class Pokemon {
    constructor(name, number, type, height, weight, category, weaknesses) {
        this.name = name;
        this.number = number;
        this.type = type;
        this.height = height;
        this.weight = weight;
        this.category = category;
        this.weaknesses = weaknesses;
    }

    saludo() {
        console.log("¡Hola! Soy " + this.name + ", y soy el número " + this.number + ".");
    }
}

const pokemon_pool = [
    new Pokemon("Bulbasaur", 1, "Grass/Poison", 0.7, 6.9, "Seed Pokémon", ["Fire", "Ice", "Psychic", "Flying"]),
    new Pokemon("Ivysaur", 2, "Grass/Poison", 1.0, 13.0, "Seed Pokémon", ["Fire", "Ice", "Psychic", "Flying"]),
    new Pokemon("Venusaur", 3, "Grass/Poison", 2.0, 100.0, "Seed Pokémon", ["Fire", "Ice", "Psychic", "Flying"]),
    new Pokemon("Charmander", 4, "Fire", 0.6, 8.5, "Lizard Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Charmeleon", 5, "Fire", 1.1, 19.0, "Flame Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Charizard", 6, "Fire/Flying", 1.7, 90.5, "Flame Pokémon", ["Water", "Electric", "Rock"]),
    new Pokemon("Squirtle", 7, "Water", 0.5, 9.0, "Tiny Turtle Pokémon", ["Electric", "Grass"]),
    new Pokemon("Wartortle", 8, "Water", 1.0, 22.5, "Turtle Pokémon", ["Electric", "Grass"]),
    new Pokemon("Blastoise", 9, "Water", 1.6, 85.5, "Shellfish Pokémon", ["Electric", "Grass"]),
    new Pokemon("Caterpie", 10, "Bug", 0.3, 2.9, "Worm Pokémon", ["Fire", "Flying", "Rock"]),
    new Pokemon("Metapod", 11, "Bug", 0.7, 9.9, "Cocoon Pokémon", ["Fire", "Flying", "Rock"]),
    new Pokemon("Butterfree", 12, "Bug/Flying", 1.1, 32.0, "Butterfly Pokémon", ["Fire", "Electric", "Ice", "Rock"]),
    new Pokemon("Weedle", 13, "Bug/Poison", 0.3, 3.2, "Hair Pokémon", ["Fire", "Psychic", "Flying", "Rock"]),
    new Pokemon("Kakuna", 14, "Bug/Poison", 0.6, 10.0, "Cocoon Pokémon", ["Fire", "Psychic", "Flying", "Rock"]),
    new Pokemon("Beedrill", 15, "Bug/Poison", 1.0, 29.5, "Poison Bee Pokémon", ["Fire", "Psychic", "Flying", "Rock"]),
    new Pokemon("Pidgey", 16, "Normal/Flying", 0.3, 1.8, "Tiny Bird Pokémon", ["Electric", "Ice", "Rock"]),
    new Pokemon("Pidgeotto", 17, "Normal/Flying", 1.1, 30.0, "Bird Pokémon", ["Electric", "Ice", "Rock"]),
    new Pokemon("Pidgeot", 18, "Normal/Flying", 1.5, 39.5, "Bird Pokémon", ["Electric", "Ice", "Rock"]),
    new Pokemon("Rattata", 19, "Normal", 0.3, 3.5, "Mouse Pokémon", ["Fighting"]),
    new Pokemon("Raticate", 20, "Normal", 0.7, 18.5, "Mouse Pokémon", ["Fighting"]),
    new Pokemon("Spearow", 21, "Normal/Flying", 0.3, 2.0, "Tiny Bird Pokémon", ["Electric", "Ice", "Rock"]),
    new Pokemon("Fearow", 22, "Normal/Flying", 1.2, 38.0, "Beak Pokémon", ["Electric", "Ice", "Rock"]),
    new Pokemon("Ekans", 23, "Poison", 2.0, 6.9, "Snake Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Arbok", 24, "Poison", 3.5, 65.0, "Cobra Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Pikachu", 25, "Electric", 0.4, 6.0, "Mouse Pokémon", ["Ground"]),
    new Pokemon("Raichu", 26, "Electric", 0.8, 30.0, "Mouse Pokémon", ["Ground"]),
    new Pokemon("Sandshrew", 27, "Ground", 0.6, 12.0, "Mouse Pokémon", ["Water", "Grass", "Ice"]),
    new Pokemon("Sandslash", 28, "Ground", 1.0, 29.5, "Mouse Pokémon", ["Water", "Grass", "Ice"]),
    new Pokemon("Nidoran♀", 29, "Poison", 0.4, 7.0, "Poison Pin Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Nidorina", 30, "Poison", 0.8, 20.0, "Poison Pin Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Nidoqueen", 31, "Poison/Ground", 1.3, 60.0, "Drill Pokémon", ["Water", "Ice", "Psychic", "Ground"]),
    new Pokemon("Nidoran♂", 32, "Poison", 0.5, 9.0, "Poison Pin Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Nidorino", 33, "Poison", 0.9, 19.5, "Poison Pin Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Nidoking", 34, "Poison/Ground", 1.4, 62.0, "Drill Pokémon", ["Water", "Ice", "Psychic", "Ground"]),
    new Pokemon("Clefairy", 35, "Normal", 0.6, 7.5, "Fairy Pokémon", ["Fighting"]),
    new Pokemon("Clefable", 36, "Normal", 1.3, 40.0, "Fairy Pokémon", ["Fighting"]),
    new Pokemon("Vulpix", 37, "Fire", 0.6, 9.9, "Fox Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Ninetales", 38, "Fire", 1.1, 19.9, "Fox Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Jigglypuff", 39, "Normal", 0.5, 5.5, "Balloon Pokémon", ["Fighting"]),
    new Pokemon("Wigglytuff", 40, "Normal", 1.0, 12.0, "Balloon Pokémon", ["Fighting"]),
    new Pokemon("Zubat", 41, "Poison/Flying", 0.8, 7.5, "Bat Pokémon", ["Electric", "Psychic", "Ice", "Rock"]),
    new Pokemon("Golbat", 42, "Poison/Flying", 1.6, 55.0, "Bat Pokémon", ["Electric", "Psychic", "Ice", "Rock"]),
    new Pokemon("Oddish", 43, "Grass/Poison", 0.5, 5.4, "Weed Pokémon", ["Fire", "Ice", "Psychic", "Flying"]),
    new Pokemon("Gloom", 44, "Grass/Poison", 0.8, 8.6, "Weed Pokémon", ["Fire", "Ice", "Psychic", "Flying"]),
    new Pokemon("Vileplume", 45, "Grass/Poison", 1.2, 18.6, "Flower Pokémon", ["Fire", "Ice", "Psychic", "Flying"]),
    new Pokemon("Paras", 46, "Bug/Grass", 0.3, 5.4, "Mushroom Pokémon", ["Fire", "Flying", "Psychic", "Bug", "Ice"]),
    new Pokemon("Parasect", 47, "Bug/Grass", 1.0, 29.5, "Mushroom Pokémon", ["Fire", "Flying", "Psychic", "Bug", "Ice"]),
    new Pokemon("Venonat", 48, "Bug/Poison", 1.0, 30.0, "Insect Pokémon", ["Fire", "Flying", "Psychic", "Rock"]),
    new Pokemon("Venomoth", 49, "Bug/Poison", 1.5, 12.5, "Poison Moth Pokémon", ["Fire", "Flying", "Psychic", "Rock"]),
    new Pokemon("Diglett", 50, "Ground", 0.2, 0.8, "Mole Pokémon", ["Water", "Grass", "Ice"]),
    new Pokemon("Dugtrio", 51, "Ground", 0.7, 33.3, "Mole Pokémon", ["Water", "Grass", "Ice"]),
    new Pokemon("Meowth", 52, "Normal", 0.4, 4.2, "Scratch Cat Pokémon", ["Fighting"]),
    new Pokemon("Persian", 53, "Normal", 1.0, 32.0, "Classy Cat Pokémon", ["Fighting"]),
    new Pokemon("Psyduck", 54, "Water", 0.8, 19.6, "Duck Pokémon", ["Electric", "Grass"]),
    new Pokemon("Golduck", 55, "Water", 1.7, 76.6, "Duck Pokémon", ["Electric", "Grass"]),
    new Pokemon("Mankey", 56, "Fighting", 0.5, 28.0, "Pig Monkey Pokémon", ["Flying", "Psychic", "Fairy"]),
    new Pokemon("Primeape", 57, "Fighting", 1.0, 32.0, "Pig Monkey Pokémon", ["Flying", "Psychic", "Fairy"]),
    new Pokemon("Growlithe", 58, "Fire", 0.7, 19.0, "Puppy Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Arcanine", 59, "Fire", 1.9, 155.0, "Legendary Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Poliwag", 60, "Water", 0.6, 12.4, "Tadpole Pokémon", ["Electric", "Grass"]),
    new Pokemon("Poliwhirl", 61, "Water", 1.0, 20.0, "Tadpole Pokémon", ["Electric", "Grass"]),
    new Pokemon("Poliwrath", 62, "Water/Fighting", 1.3, 54.0, "Tadpole Pokémon", ["Electric", "Grass", "Flying", "Psychic"]),
    new Pokemon("Abra", 63, "Psychic", 0.9, 19.5, "Psi Pokémon", ["Bug", "Ghost", "Dark"]),
    new Pokemon("Kadabra", 64, "Psychic", 1.3, 56.5, "Psi Pokémon", ["Bug", "Ghost", "Dark"]),
    new Pokemon("Alakazam", 65, "Psychic", 1.5, 48.0, "Psi Pokémon", ["Bug", "Ghost", "Dark"]),
    new Pokemon("Machop", 66, "Fighting", 0.8, 19.5, "Superpower Pokémon", ["Flying", "Psychic", "Fairy"]),
    new Pokemon("Machoke", 67, "Fighting", 1.5, 70.5, "Superpower Pokémon", ["Flying", "Psychic", "Fairy"]),
    new Pokemon("Machamp", 68, "Fighting", 1.6, 130.0, "Superpower Pokémon", ["Flying", "Psychic", "Fairy"]),
    new Pokemon("Bellsprout", 69, "Grass/Poison", 0.7, 4.0, "Flower Pokémon", ["Fire", "Ice", "Psychic", "Flying"]),
    new Pokemon("Weepinbell", 70, "Grass/Poison", 1.0, 6.4, "Flycatcher Pokémon", ["Fire", "Ice", "Psychic", "Flying"]),
    new Pokemon("Victreebel", 71, "Grass/Poison", 1.7, 15.5, "Flycatcher Pokémon", ["Fire", "Ice", "Psychic", "Flying"]),
    new Pokemon("Tentacool", 72, "Water/Poison", 0.9, 45.5, "Jellyfish Pokémon", ["Electric", "Ground", "Psychic", "Rock"]),
    new Pokemon("Tentacruel", 73, "Water/Poison", 1.6, 55.0, "Jellyfish Pokémon", ["Electric", "Ground", "Psychic", "Rock"]),
    new Pokemon("Geodude", 74, "Rock/Ground", 0.4, 20.0, "Rock Pokémon", ["Water", "Grass", "Ice", "Fighting"]),
    new Pokemon("Graveler", 75, "Rock/Ground", 1.0, 105.0, "Rock Pokémon", ["Water", "Grass", "Ice", "Fighting"]),
    new Pokemon("Golem", 76, "Rock/Ground", 1.4, 300.0, "Megaton Pokémon", ["Water", "Grass", "Ice", "Fighting"]),
    new Pokemon("Ponyta", 77, "Fire", 1.0, 30.0, "Fire Horse Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Rapidash", 78, "Fire", 1.7, 95.0, "Fire Horse Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Slowpoke", 79, "Water/Psychic", 1.2, 36.0, "Dopey Pokémon", ["Bug", "Ghost", "Electric", "Grass"]),
    new Pokemon("Slowbro", 80, "Water/Psychic", 1.6, 78.5, "Hermit Crab Pokémon", ["Bug", "Ghost", "Electric", "Grass"]),
    new Pokemon("Magnemite", 81, "Electric/Steel", 0.3, 6.0, "Magnet Pokémon", ["Fire", "Fighting", "Ground"]),
    new Pokemon("Magneton", 82, "Electric/Steel", 1.0, 60.0, "Magnet Pokémon", ["Fire", "Fighting", "Ground"]),
    new Pokemon("Farfetch'd", 83, "Normal/Flying", 0.8, 15.0, "Wild Duck Pokémon", ["Electric", "Ice", "Rock"]),
    new Pokemon("Doduo", 84, "Normal/Flying", 1.4, 39.2, "Twin Bird Pokémon", ["Electric", "Ice", "Rock"]),
    new Pokemon("Dodrio", 85, "Normal/Flying", 1.8, 85.2, "Three Bird Pokémon", ["Electric", "Ice", "Rock"]),
    new Pokemon("Seel", 86, "Water", 1.1, 90.0, "Sea Lion Pokémon", ["Electric", "Grass"]),
    new Pokemon("Dewgong", 87, "Water/Ice", 1.7, 120.0, "Sea Lion Pokémon", ["Electric", "Grass", "Rock", "Fighting"]),
    new Pokemon("Grimer", 88, "Poison", 0.9, 30.0, "Sludge Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Muk", 89, "Poison", 1.2, 30.0, "Sludge Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Shellder", 90, "Water", 0.3, 4.0, "Bivalve Pokémon", ["Electric", "Grass"]),
    new Pokemon("Cloyster", 91, "Water/Ice", 1.5, 132.5, "Bivalve Pokémon", ["Electric", "Grass", "Rock", "Fighting"]),
    new Pokemon("Gastly", 92, "Ghost/Poison", 1.3, 0.1, "Gas Pokémon", ["Psychic", "Ghost", "Dark"]),
    new Pokemon("Haunter", 93, "Ghost/Poison", 1.6, 0.1, "Gas Pokémon", ["Psychic", "Ghost", "Dark"]),
    new Pokemon("Gengar", 94, "Ghost/Poison", 1.5, 40.5, "Shadow Pokémon", ["Psychic", "Ghost", "Dark"]),
    new Pokemon("Onix", 95, "Rock/Ground", 8.8, 210.0, "Rock Snake Pokémon", ["Water", "Grass", "Ice", "Fighting"]),
    new Pokemon("Drowzee", 96, "Psychic", 1.0, 32.4, "Hypnosis Pokémon", ["Bug", "Ghost", "Dark"]),
    new Pokemon("Hypno", 97, "Psychic", 1.6, 75.6, "Hypnosis Pokémon", ["Bug", "Ghost", "Dark"]),
    new Pokemon("Krabby", 98, "Water", 0.4, 6.5, "Pincer Pokémon", ["Electric", "Grass"]),
    new Pokemon("Kingler", 99, "Water", 1.3, 60.0, "Pincer Pokémon", ["Electric", "Grass"]),
    new Pokemon("Voltorb", 100, "Electric", 0.5, 10.4, "Ball Pokémon", ["Ground"]),
    new Pokemon("Electrode", 101, "Electric", 1.2, 66.6, "Ball Pokémon", ["Ground"]),
    new Pokemon("Exeggcute", 102, "Grass/Psychic", 0.4, 2.5, "Egg Pokémon", ["Fire", "Ice", "Bug", "Flying", "Ghost", "Dark"]),
    new Pokemon("Exeggutor", 103, "Grass/Psychic", 2.0, 120.0, "Coconut Pokémon", ["Fire", "Ice", "Bug", "Flying", "Ghost", "Dark"]),
    new Pokemon("Cubone", 104, "Ground", 0.4, 6.5, "Lonely Pokémon", ["Water", "Grass", "Ice"]),
    new Pokemon("Marowak", 105, "Ground", 1.0, 45.0, "Bone Keeper Pokémon", ["Water", "Grass", "Ice"]),
    new Pokemon("Hitmonlee", 106, "Fighting", 1.5, 49.8, "Kicking Pokémon", ["Flying", "Psychic", "Fairy"]),
    new Pokemon("Hitmonchan", 107, "Fighting", 1.4, 50.2, "Punching Pokémon", ["Flying", "Psychic", "Fairy"]),
    new Pokemon("Lickitung", 108, "Normal", 1.2, 65.5, "Licking Pokémon", ["Fighting"]),
    new Pokemon("Koffing", 109, "Poison", 0.6, 1.0, "Poison Gas Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Weezing", 110, "Poison", 1.2, 9.5, "Toxic Pokémon", ["Ground", "Psychic"]),
    new Pokemon("Rhyhorn", 111, "Ground/Rock", 1.0, 115.0, "Spikes Pokémon", ["Water", "Grass", "Ice", "Fighting"]),
    new Pokemon("Rhydon", 112, "Ground/Rock", 1.9, 120.0, "Drill Pokémon", ["Water", "Grass", "Ice", "Fighting"]),
    new Pokemon("Chansey", 113, "Normal", 1.1, 34.6, "Egg Pokémon", ["Fighting"]),
    new Pokemon("Tangela", 114, "Grass", 1.0, 35.0, "Vine Pokémon", ["Fire", "Ice", "Poison", "Flying"]),
    new Pokemon("Kangaskhan", 115, "Normal", 2.2, 210.0, "Parent Pokémon", ["Fighting"]),
    new Pokemon("Horsea", 116, "Water", 0.4, 8.0, "Seahorse Pokémon", ["Electric", "Grass"]),
    new Pokemon("Seadra", 117, "Water", 1.2, 25.0, "Seahorse Pokémon", ["Electric", "Grass"]),
    new Pokemon("Goldeen", 118, "Water", 0.6, 15.0, "Goldfish Pokémon", ["Electric", "Grass"]),
    new Pokemon("Seaking", 119, "Water", 1.3, 39.0, "Goldfish Pokémon", ["Electric", "Grass"]),
    new Pokemon("Staryu", 120, "Water", 0.8, 34.5, "Starshape Pokémon", ["Electric", "Grass"]),
    new Pokemon("Starmie", 121, "Water/Psychic", 1.1, 80.0, "Mysterious Pokémon", ["Electric", "Grass", "Bug", "Ghost"]),
    new Pokemon("Mr. Mime", 122, "Psychic", 1.3, 54.5, "Barrier Pokémon", ["Bug", "Ghost", "Dark"]),
    new Pokemon("Scyther", 123, "Bug/Flying", 1.5, 56.0, "Mantis Pokémon", ["Electric", "Ice", "Rock"]),
    new Pokemon("Jynx", 124, "Ice/Psychic", 1.4, 40.6, "Human Shape Pokémon", ["Fire", "Bug", "Rock", "Dark"]),
    new Pokemon("Electabuzz", 125, "Electric", 1.1, 61.0, "Electric Pokémon", ["Ground"]),
    new Pokemon("Magmar", 126, "Fire", 1.3, 44.5, "Spitfire Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Pinsir", 127, "Bug", 1.5, 55.0, "Stag Beetle Pokémon", ["Fire", "Flying", "Rock"]),
    new Pokemon("Tauros", 128, "Normal", 1.4, 88.4, "Wild Bull Pokémon", ["Fighting"]),
    new Pokemon("Magikarp", 129, "Water", 0.9, 10.0, "Fish Pokémon", ["Electric", "Grass"]),
    new Pokemon("Gyarados", 130, "Water/Flying", 6.5, 235.0, "Atrocious Pokémon", ["Electric", "Rock"]),
    new Pokemon("Lapras", 131, "Water/Ice", 2.5, 220.0, "Transport Pokémon", ["Electric", "Grass", "Rock", "Fighting"]),
    new Pokemon("Ditto", 132, "Normal", 0.3, 4.0, "Transform Pokémon", ["Fighting"]),
    new Pokemon("Eevee", 133, "Normal", 0.3, 6.5, "Evolution Pokémon", ["Fighting"]),
    new Pokemon("Vaporeon", 134, "Water", 1.0, 29.0, "Bubble Jet Pokémon", ["Electric", "Grass"]),
    new Pokemon("Jolteon", 135, "Electric", 0.8, 24.5, "Lightning Pokémon", ["Ground"]),
    new Pokemon("Flareon", 136, "Fire", 0.9, 25.0, "Flame Pokémon", ["Water", "Ground", "Rock"]),
    new Pokemon("Porygon", 137, "Normal", 0.8, 36.5, "Virtual Pokémon", ["Fighting"]),
    new Pokemon("Omanyte", 138, "Rock/Water", 0.4, 7.5, "Spiral Pokémon", ["Electric", "Grass", "Fighting", "Ground"]),
    new Pokemon("Omastar", 139, "Rock/Water", 1.0, 35.0, "Spiral Pokémon", ["Electric", "Grass", "Fighting", "Ground"]),
    new Pokemon("Kabuto", 140, "Rock/Water", 0.5, 11.5, "Shellfish Pokémon", ["Electric", "Grass", "Fighting", "Ground"]),
    new Pokemon("Kabutops", 141, "Rock/Water", 1.3, 40.5, "Shellfish Pokémon", ["Electric", "Grass", "Fighting", "Ground"]),
    new Pokemon("Aerodactyl", 142, "Rock/Flying", 1.8, 59.0, "Fossil Pokémon", ["Water", "Electric", "Ice"]),
    new Pokemon("Snorlax", 143, "Normal", 2.1, 460.0, "Sleeping Pokémon", ["Fighting"]),
    new Pokemon("Articuno", 144, "Ice/Flying", 1.7, 55.4, "Freeze Pokémon", ["Rock", "Electric", "Fire", "Steel"]),
    new Pokemon("Zapdos", 145, "Electric/Flying", 1.6, 52.6, "Electric Pokémon", ["Rock", "Ice"]),
    new Pokemon("Moltres", 146, "Fire/Flying", 2.0, 60.0, "Flame Pokémon", ["Water", "Electric", "Rock"]),
    new Pokemon("Dratini", 147, "Dragon", 1.8, 3.3, "Dragon Pokémon", ["Ice", "Dragon", "Fairy"]),
    new Pokemon("Dragonair", 148, "Dragon", 4.0, 16.5, "Dragon Pokémon", ["Ice", "Dragon", "Fairy"]),
    new Pokemon("Dragonite", 149, "Dragon/Flying", 2.2, 210.0, "Dragon Pokémon", ["Ice", "Rock", "Dragon", "Fairy"]),
    new Pokemon("Mewtwo", 150, "Psychic", 2.0, 122.0, "Genetic Pokémon", ["Bug", "Ghost", "Dark"]),
    new Pokemon("Mew", 151, "Psychic", 0.4, 4.0, "New Species Pokémon", ["Bug", "Ghost", "Dark"])
];

console.log("Pokemons: ", pokemon_pool);

const normalTypePokemon = pokemon_pool.filter(function(pokemon) {
    return pokemon.type.includes("Normal");
});

console.log("Pokemons de tipo Normal: ", normalTypePokemon);

const normalTypePokemonSimple = normalTypePokemon.map(function(pokemon) {
    return {
        name: pokemon.name,
        number: pokemon.number
    };
});

console.log("Pokemons de tipo Normal (simplificado): ", normalTypePokemonSimple); 

document.addEventListener("DOMContentLoaded", function () {
  const pokemonList = document.getElementById("pokemon-container");
  pokemon_pool.forEach(function (pokemon) {
    const pokemonItem = pokemonList.insertAdjacentHTML('beforeend',
        '        <div class="column is-one-quarter">' +
        '          <div class="card">' +
        '            <div class="card-image">' +
        '              <figure class="image is-4by3">' +
        '                <img src="https://bulma.io/assets/images/placeholders/1280x960.png" alt="Placeholder image" />' +
        "              </figure>" +
        "            </div>" +
        '            <div class="card-content">' +
        '              <div class="media">' +
        '                <div class="media-content">' +
        '                  <p class="title is-4">'+pokemon.name+'</p>' +
        '                  <p class="subtitle is-6">No. '+pokemon.number+'</p>' +
        "                </div>" +
        "              </div>" +
        '              <div class="content">' +
        "                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec" +
        '                iaculis mauris. <a>@bulmaio</a>. <a href="#">#css</a>' +
        '                <a href="#">#responsive</a>' +
        "              </div>" +
        "            </div>" +
        "          </div>" +
        "        </div>",
    );
    console.log("Pokemon agregado: ", pokemon.name);
  });
});