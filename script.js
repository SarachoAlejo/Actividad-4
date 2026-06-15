document.getElementById("miFormulario").addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let edad = parseInt(document.getElementById("edad").value);
    let pais = document.getElementById("pais").value;
    let terminos = document.getElementById("terminos").checked;

    if (nombre.length < 5) {
        alert("El nombre debe tener al menos 5 caracteres.");
        return;
    }

    if (edad < 18 || edad > 60) {
        alert("La edad debe estar entre 18 y 60 años.");
        return;
    }

    if (!terminos) {
        alert("Debe aceptar los términos.");
        return;
    }

    let url = `resultado.html?nombre=${encodeURIComponent(nombre)}
    &email=${encodeURIComponent(email)}
    &edad=${edad}
    &pais=${encodeURIComponent(pais)}`;

    window.location.href = url;
});