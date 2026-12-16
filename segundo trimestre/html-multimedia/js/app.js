// Esperamos a que todo el HTML esté cargado antes de ejecutar el código
document.addEventListener("DOMContentLoaded", () => {

    // -----------------------------------------------------------------
    // 1. MODO OSCURO
    // -----------------------------------------------------------------
    const btnTema = document.getElementById("btn-tema");

    btnTema.addEventListener("click", () => {
        // Añade o quita la clase "oscuro" en el <body>
        document.body.classList.toggle("oscuro");
        const esOscuro = document.body.classList.contains("oscuro");
        // Cambia el texto del botón según el tema activo
        btnTema.textContent = esOscuro ? "Modo claro" : "Modo oscuro";
    });

    // -----------------------------------------------------------------
    // 2. CARRUSEL AUTOMÁTICO CON FLECHAS Y BARRA DE PROGRESO
    // -----------------------------------------------------------------
    // Lista de fotos que se muestran en el carrusel
    const fotos = [
        {
            src: "media/fotos/coche1.jpg",
            alt: "Coche deportivo rojo aparcado en una carretera de montaña",
            pie: "Deportivo rojo en carretera"
        },
        {
            src: "media/fotos/coche2.jpg",
            alt: "Deportivo negro visto desde el lateral en estudio",
            pie: "Perfil aerodinámico en negro"
        },
        {
            src: "media/fotos/coche4.jpg",
            alt: "Deportivo rojo en carretera abierta",
            pie: "Carrocería en rojo clásico"
        },
        {
            src: "media/fotos/coche8.jpg",
            alt: "Coche deportivo clásico visto desde el frontal",
            pie: "Frontal clásico de competición"
        }
    ];

    let indice = 0;      // Posición de la foto actual
    let porcentaje = 0;  // Progreso de la barra (de 0 a 100)

    const carruselImg = document.getElementById("carrusel-img");
    const carruselPie = document.getElementById("carrusel-pie");
    const progresoRelleno = document.getElementById("progreso-relleno");
    const btnAnterior = document.getElementById("btn-anterior");
    const btnSiguiente = document.getElementById("btn-siguiente");
    const carruselZona = document.getElementById("carrusel-zona");

    // Cambia la foto del carrusel con un efecto de fundido suave
    function cambiarFoto(nuevoIndice) {
        // El operador % hace que al llegar al final vuelva al principio (y viceversa)
        indice = (nuevoIndice + fotos.length) % fotos.length;
        porcentaje = 0;
        progresoRelleno.style.width = "0%";

        carruselImg.classList.add("desvanecer");
        setTimeout(() => {
            carruselImg.src = fotos[indice].src;
            carruselImg.alt = fotos[indice].alt;
            carruselImg.classList.remove("desvanecer");
        }, 180);

        carruselPie.textContent = `${indice + 1} / ${fotos.length} — ${fotos[indice].pie}`;
    }

    // Botones de flecha izquierda y derecha dentro del carrusel
    btnAnterior.addEventListener("click", () => cambiarFoto(indice - 1));
    btnSiguiente.addEventListener("click", () => cambiarFoto(indice + 1));

    // Avance automático continuo cada 4 segundos (100ms * 40 pasos)
    setInterval(() => {
        porcentaje += 2.5;
        progresoRelleno.style.width = `${porcentaje}%`;
        if (porcentaje >= 100) {
            cambiarFoto(indice + 1);
        }
    }, 100);

    // Control con las flechas del teclado
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "ArrowLeft") {
            cambiarFoto(indice - 1);
        } else if (evento.key === "ArrowRight") {
            cambiarFoto(indice + 1);
        }
    });

    // Control táctil para deslizar con el dedo en móvil
    let inicioX = 0;
    carruselZona.addEventListener("touchstart", (evento) => {
        inicioX = evento.touches[0].clientX;
    }, { passive: true });

    carruselZona.addEventListener("touchend", (evento) => {
        const finX = evento.changedTouches[0].clientX;
        const diferencia = inicioX - finX;
        if (diferencia > 40) {
            cambiarFoto(indice + 1);
        } else if (diferencia < -40) {
            cambiarFoto(indice - 1);
        }
    });

    // -----------------------------------------------------------------
    // 3. MODAL PARA AMPLIAR IMÁGENES AL HACER CLIC
    // -----------------------------------------------------------------
    const modal = document.getElementById("modal-imagen");
    const modalImg = document.getElementById("modal-img");
    const modalTexto = document.getElementById("modal-texto");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal");
    const imagenesAmpliables = document.querySelectorAll("[data-ampliable]");

    // Al hacer clic en cualquier foto de la galería, se abre el modal
    imagenesAmpliables.forEach((imagen) => {
        imagen.addEventListener("click", () => {
            modalImg.src = imagen.src;
            modalImg.alt = imagen.alt;
            modalTexto.textContent = imagen.alt;
            modal.hidden = false;
        });
    });

    function cerrarModal() {
        modal.hidden = true;
    }

    // Cerrar con el botón, haciendo clic fuera o pulsando Escape
    btnCerrarModal.addEventListener("click", cerrarModal);

    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) {
            cerrarModal();
        }
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && !modal.hidden) {
            cerrarModal();
        }
    });

});
