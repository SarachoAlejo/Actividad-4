const parametros = new URLSearchParams(window.location.search);

const nombre = parametros.get("nombre");
const email = parametros.get("email");
const edad = parametros.get("edad");
const pais = parametros.get("pais");

if (!nombre || !email || !edad || !pais) {
    document.getElementById("resultado").innerHTML +=
        "<p>No se recibieron datos correctamente.</p>";
} else {
    document.getElementById("resultado").innerHTML += `
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Edad:</strong> ${edad}</p>
        <p><strong>País:</strong> ${pais}</p>
    `;
}