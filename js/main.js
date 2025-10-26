// let titulo = document.querySelector("#imagen")


document.querySelector("#formulario").addEventListener("submit", (event) =>{
    event.preventDefault(); //previene la recarga de pagina

    const nombre = document.querySelector("#nombre").value;
    const mensajeDiv = document.querySelector("#mensaje");

    mensajeDiv.innerHTML = <p style="color: green;">Gracias ${nombre}!
    Tu Formulario se envio correctamente.</p>;
});
