document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("formulario");
    const resumen = document.getElementById("resumen");
    const listaResumen = document.getElementById("lista-resumen");
    const btnReiniciar = document.getElementById("btn-reiniciar");
    const barraProgreso = document.getElementById("progreso");

    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const tiempo = document.getElementById("tiempo");
    const fecha = document.getElementById("fecha_nacimiento");
    const comentarios = document.getElementById("comentarios");
    const contadorComentarios = document.getElementById("contador-comentarios");

    const checkOtras = document.getElementById("check-otras");
    const campoOtras = document.getElementById("campo-otras");
    const inputOtras = document.getElementById("otras-redes");

    const errorNombre = document.getElementById("error-nombre");
    const errorEmail = document.getElementById("error-email");
    const errorTiempo = document.getElementById("error-tiempo");

    // 1. Mostrar u ocultar el campo "Otras"
    checkOtras.addEventListener("change", () => {
        campoOtras.hidden = !checkOtras.checked;
        if (!checkOtras.checked) {
            inputOtras.value = "";
        }
    });

    // 2. Contador de caracteres en comentarios (máximo 300)
    comentarios.addEventListener("input", () => {
        contadorComentarios.textContent = `${comentarios.value.length} / 300 caracteres`;
        actualizarProgreso();
    });

    // 3. Barra de progreso según campos completados
    function actualizarProgreso() {
        let completados = 0;
        const total = 3; // nombre, correo y tiempo de uso

        if (nombre.value.trim() !== "") completados++;
        if (email.value.trim() !== "") completados++;
        if (tiempo.value !== "") completados++;

        barraProgreso.style.width = `${(completados / total) * 100}%`;
    }

    formulario.addEventListener("input", actualizarProgreso);
    formulario.addEventListener("change", actualizarProgreso);

    // 4. Validación y resumen al enviar
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        let valido = true;
        errorNombre.textContent = "";
        errorEmail.textContent = "";
        errorTiempo.textContent = "";

        if (nombre.value.trim() === "") {
            errorNombre.textContent = "Escribe tu nombre.";
            valido = false;
        }

        if (email.value.trim() === "" || !email.value.includes("@")) {
            errorEmail.textContent = "Introduce un correo electrónico válido.";
            valido = false;
        }

        if (tiempo.value === "") {
            errorTiempo.textContent = "Selecciona cuánto tiempo al día las usas.";
            valido = false;
        }

        if (!valido) return;

        // Recogemos las respuestas para el resumen
        const redesMarcadas = Array.from(
            formulario.querySelectorAll('input[name="redes[]"]:checked')
        ).map((cb) => cb.value);

        if (checkOtras.checked && inputOtras.value.trim() !== "") {
            redesMarcadas.push(inputOtras.value.trim());
        }

        const usoSeleccionado = formulario.querySelector('input[name="uso"]:checked');

        const datos = [
            ["Nombre", nombre.value.trim()],
            ["Correo electrónico", email.value.trim()],
            ["Fecha de nacimiento", fecha.value || "No indicada"],
            ["Redes sociales", redesMarcadas.length > 0 ? redesMarcadas.join(", ") : "Ninguna"],
            ["Tiempo de uso diario", tiempo.value],
            ["Uso principal", usoSeleccionado ? usoSeleccionado.value : "No indicado"],
            ["Comentarios", comentarios.value.trim() || "Sin comentarios"]
        ];

        listaResumen.innerHTML = "";
        datos.forEach(([titulo, valor]) => {
            const dt = document.createElement("dt");
            dt.textContent = titulo;
            const dd = document.createElement("dd");
            dd.textContent = valor;
            listaResumen.appendChild(dt);
            listaResumen.appendChild(dd);
        });

        formulario.hidden = true;
        resumen.hidden = false;
        barraProgreso.style.width = "100%";
    });

    // 5. Botón para volver a empezar
    btnReiniciar.addEventListener("click", () => {
        formulario.reset();
        campoOtras.hidden = true;
        contadorComentarios.textContent = "0 / 300 caracteres";
        errorNombre.textContent = "";
        errorEmail.textContent = "";
        errorTiempo.textContent = "";
        resumen.hidden = true;
        formulario.hidden = false;
        actualizarProgreso();
    });

});
