// let titulo = document.querySelector("#imagen")

// tomar el formulario
document.querySelector("#formulario").addEventListener("submit", (event) =>{
    event.preventDefault(); //previene la recarga de pagina

    const nombre = document.querySelector("#nombre").value;
    const correo = document.querySelector("#correo").value;
    const comentario = document.querySelector("#comentario").value;
    const mensajeDiv = document.querySelector("#mensaje");

    mensajeDiv.innerHTML = `<p style="color: green;">Gracias ${nombre}!Tu Formulario se envio correctamente.</p>`
});



// document.querySelector("boton2").addEventListener("onclickdown", (event) =>{
//     event.preventDefault();

//     const parrafo = createElement("p");
    


// })

let contadorTarjetas =0;

document.querySelector("#añadirTarjeta").addEventListener("click", () => {
    contadorTarjetas++;

    const nuevaTarjeta = document.createElement("div");
    nuevaTarjeta.className = "tarjeta";
    nuevaTarjeta.innerHTML = `
    <h3>Tarjeta #${contadorTarjetas}</h3>
    <p>Esta es la tarjeta ${contadorTarjetas} creada dinamicamente.</p>
    <button onclick="this.parentElement.remove()">Eliminar</button>`;

    document.querySelector("#contenedorTarjetas").appendChild(nuevaTarjeta);
})

let contadorComentarios =0;

document.querySelector("#boton").addEventListener("click", () => {
    contadorComentario++;

    const nuevoComentario = document.createElement("div");
    nuevoComentario.className = "comentario";
    nuevoComentario.innerHTML = `
    <h3>${nombre.value}</h3>
    <p>Tu comentario es: ${comentario.value} creada dinamicamente.</p>`

    document.querySelector("#contenedorComentarios").appendChild(nuevoComentario);
})