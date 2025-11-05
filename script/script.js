const menu = document.querySelector('#poke-menu');
const pokeInfo = document.querySelector('#poke-info');

fetch("/assets/data.json")
    .then(response => response.json()) // Convertir a JSON
    .then(data => {
        createPokemon(data);
    })
    .catch(error => console.error("Error:", error));

function createPokemon(pokemons){
    pokemons.forEach(pokemon => {
        const pokemonListElement = document.createElement('li');

        pokemonListElement.addEventListener('click', () => {
            console.log(pokemon.nombre);
            showPokeInfo(pokemon);
        });

        pokemonListElement.innerText = pokemon.nombre;
        menu.appendChild(pokemonListElement);
    });
}

function showPokeInfo(pokemon){
    const p = document.createElement('p');
    pokeInfo.innerHTML = null;

    p.innerText = 'Nombre: ' + pokemon.nombre;

    pokeInfo.appendChild(getPokemonImg(pokemon.nombre));
    pokeInfo.appendChild(p);
}

function getPokemonImg(pokeName){
    const img = document.createElement('img');

    img.src = '/assets/img/' + pokeName.toLowerCase() + '.png';
    img.classList.add('pokemon-img');

    return img;
}