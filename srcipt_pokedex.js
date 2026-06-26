
    document
        .getElementById("pokemon")
        .addEventListener(`keydown`, function(event) {
            if (event.key === 'Enter') {
            event.preventDefault();
            console.log('Se presionó la tecla Enter en el input');
            buscarPokemon();
            }
            });

    async function buscarPokemon() {
        const pokemon = document.getElementById("pokemon").value;
        const URL = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;

        if (pokemon.trim() === "") {
        alert("Escribí el nombre de un Pokemon");
        return;}

        const respuesta = await fetch (URL);
        if (!respuesta.ok) {
        alert("Pokemon no encontrado");
        return;
        }
        const datos = await respuesta.json();
        document.getElementById("contenedor-cartas").style.display = "grid";
    
        let tipos = "";
        datos.types.forEach(tipo => {
        tipos += tipo.type.name + " ";});
        console.log(tipos);
         
    const contenedor = document.getElementById("contenedor-cartas");

 console.log(datos.stats);   
 const tipoPrincipal = datos.types[0].type.name;
 const hp = datos.stats[0].base_stat;
 const atk = datos.stats[1].base_stat;
 const def = datos.stats[2].base_stat;         
 const spd = datos.stats[5].base_stat;

 contenedor.innerHTML += `
    <div class="card-pokemon">
        <h2 class="nombre">#${datos.id} ${datos.name}</h2>
        <button onclick="guardarFavorito('${datos.name}')">
        ⭐
        </button>    
        <div class="contenedor-imagenes">
            <img src="${datos.sprites.front_default}">
            <img src="${datos.sprites.back_default}">
        </div>
            <p class="${tipoPrincipal}">Tipo: ${tipos}</p>
            <p class="altura">Altura: ${datos.height}</p>
            <p class="peso">Peso: ${datos.weight}</p>
        <div class="stats">
            <p>HP: ${hp}</P>
            <p>ATK: ${atk}</P>
            <p>DEF: ${def}</P>
            <p>SPD: ${spd}</P>
        </div>
    </div>`;

 
  document.getElementById("pokemon").value = "";
        // cambiar color al tipo
    };

function guardarFavorito(nombrePokemon) {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    if (favoritos.includes(nombrePokemon)) {
       alert("⚠️ " + nombrePokemon + " ya está en favoritos!");
    return;
    }
    favoritos.push(nombrePokemon);
    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritos)
    );
    console.log(favoritos);
}

function mostrarFavoritos() {

    const favoritos =
        JSON.parse(localStorage.getItem("favoritos")) || [];

    const contenedor =
        document.getElementById("favoritos");

    contenedor.innerHTML = "";

    favoritos.forEach(nombre => {

        contenedor.innerHTML += `
            <div class="favorito">
            <span onclick="buscarFavorito('${nombre}')">${nombre}</span>
            <button onclick="eliminarFavorito('${nombre}')">
                ❌
            </button>
        </div>
        `;
    });
    document.getElementById("ocultar").style.display = "block";
    document.getElementById("mostrar").style.display = "none";
    document.getElementById("favoritos").style.display = "block";
}
function ocultarFavoritos() {
    document.getElementById("favoritos").style.display = "none";
    document.getElementById("ocultar").style.display = "none";
    document.getElementById("mostrar").style.display = "block";    
}

function eliminarFavorito(nombrePokemon){

    let favoritos =
    JSON.parse(localStorage.getItem("favoritos")) || [];

    favoritos = favoritos.filter(
        nombre => nombre !== nombrePokemon
    );

    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritos)
    );

    mostrarFavoritos();

}

function vaciarFavoritos() {
    localStorage.removeItem("favoritos");
    mostrarFavoritos();
}

function buscarFavorito(nombrePokemon) {   
    document.getElementById("pokemon").value = nombrePokemon;
    buscarPokemon();
} 
