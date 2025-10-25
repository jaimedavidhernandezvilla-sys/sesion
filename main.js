// Seleccionar el formulario
const formulario = document.querySelector("#contacto")

if (formulario) {
    formulario.addEventListener("submit",
        (event) => {
            //Evitar que el formulario se envie
            event.preventDefault();

            //Obtener los valores de mi formulario
            const Nombre = document.getElementById("Nombre").value;
            const mensaje = document.getElementById("mensaje").value;
            const Email = document.getElementById("Correo").value;
            const telefono = document.getElementById("telefono").value;

            //Imprimir los valores por consola
            console.log("Nombre", Nombre)
            console.log("Correo", Email)
            console.log("telefono", telefono)
            console.log("Mensaje es", mensaje)

            alert("Hola " + Nombre +
                "tu correo es " + Email +
                "tu motivo de contacto es: " + mensaje)
        })
} else {
    console.error("No se pudo encontrar el formulario con el ID #contacto")
}