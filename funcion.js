// Definición de las Expresiones Regulares
const regexDui = /^\d{8}-\d{1}$/;
const regexCorreo = /^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/;
const regexTelefono = /^[267]\d{3}-?\d{4}$/;
const regexPass = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

// Función reutilizable para evaluar cada campo
function evaluarCampo(inputId, mensajeId, expresionRegular) {
    const valor = document.getElementById(inputId).value.trim();
    const cajaMensaje = document.getElementById(mensajeId);

    if (valor === "") {
        cajaMensaje.textContent = "El campo está vacío. Ingresa un dato para probar.";
        cajaMensaje.className = "mensaje invalido";
        return;
    }

    // El método .test() evalúa si el texto cumple con la expresión regular
    if (expresionRegular.test(valor)) {
        cajaMensaje.textContent = "¡Válido! Cumple con el patrón.";
        cajaMensaje.className = "mensaje valido";
    } else {
        cajaMensaje.textContent = "Inválido. No coincide con el formato esperado.";
        cajaMensaje.className = "mensaje invalido";
    }
}

// Evento al hacer clic en el botón
document.getElementById("btnValidar").addEventListener("click", function() {
    evaluarCampo("inputDui", "msgDui", regexDui);
    evaluarCampo("inputCorreo", "msgCorreo", regexCorreo);
    evaluarCampo("inputTelefono", "msgTelefono", regexTelefono);
    evaluarCampo("inputPass", "msgPass", regexPass);
});

