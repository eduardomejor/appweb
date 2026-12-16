document.addEventListener("DOMContentLoaded", () => {

    // 1. Modo oscuro
    const btnTema = document.getElementById("btn-tema");

    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("oscuro");
        const esOscuro = document.body.classList.contains("oscuro");
        btnTema.textContent = esOscuro ? "Modo claro" : "Modo oscuro";
    });

    // 2. Carrusel completo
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

    let indice = 0;
    let reproduciendo = false;
    let intervaloProgreso = null;
    let porcentaje = 0;

    const carruselImg = document.getElementById("carrusel-img");
    const carruselPie = document.getElementById("carrusel-pie");
    const progresoRelleno = document.getElementById("progreso-relleno");
    const contenedorMiniaturas = document.getElementById("carrusel-miniaturas");
    const btnAnterior = document.getElementById("btn-anterior");
    const btnSiguiente = document.getElementById("btn-siguiente");
    const btnPlay = document.getElementById("btn-play");
    const carruselZona = document.getElementById("carrusel-zona");

    // Creamos las miniaturas debajo del carrusel
    fotos.forEach((foto, i) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "miniatura";
        boton.setAttribute("aria-label", `Ver foto ${i + 1}`);
        boton.innerHTML = `<img src="${foto.src}" alt="${foto.alt}">`;
        boton.addEventListener("click", () => {
            cambiarFoto(i);
        });
        contenedorMiniaturas.appendChild(boton);
    });

    const miniaturas = contenedorMiniaturas.querySelectorAll(".miniatura");

    function cambiarFoto(nuevoIndice) {
        indice = (nuevoIndice + fotos.length) % fotos.length;
        porcentaje = 0;
        progresoRelleno.style.width = "0%";

        // Fundido suave al cambiar de imagen
        carruselImg.classList.add("desvanecer");
        setTimeout(() => {
            carruselImg.src = fotos[indice].src;
            carruselImg.alt = fotos[indice].alt;
            carruselImg.classList.remove("desvanecer");
        }, 180);

        carruselPie.textContent = `${indice + 1} / ${fotos.length} — ${fotos[indice].pie}`;

        miniaturas.forEach((min, i) => {
            min.classList.toggle("activa", i === indice);
        });
    }

    btnAnterior.addEventListener("click", () => cambiarFoto(indice - 1));
    btnSiguiente.addEventListener("click", () => cambiarFoto(indice + 1));

    // Reproducir y pausar con barra de progreso
    function alternarReproduccion() {
        if (reproduciendo) {
            clearInterval(intervaloProgreso);
            reproduciendo = false;
            btnPlay.textContent = "Reproducir";
        } else {
            reproduciendo = true;
            btnPlay.textContent = "Pausar";
            intervaloProgreso = setInterval(() => {
                porcentaje += 2.5;
                progresoRelleno.style.width = `${porcentaje}%`;
                if (porcentaje >= 100) {
                    cambiarFoto(indice + 1);
                }
            }, 100);
        }
    }

    btnPlay.addEventListener("click", alternarReproduccion);

    // Flechas del teclado
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "ArrowLeft") {
            cambiarFoto(indice - 1);
        } else if (evento.key === "ArrowRight") {
            cambiarFoto(indice + 1);
        }
    });

    // Deslizar con el dedo en móvil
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

    // Marcamos la primera miniatura al iniciar
    miniaturas[0].classList.add("activa");

    // 3. Modal para ampliar imágenes (cerrar con botón, fondo o Escape)
    const modal = document.getElementById("modal-imagen");
    const modalImg = document.getElementById("modal-img");
    const modalTexto = document.getElementById("modal-texto");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal");
    const imagenesAmpliables = document.querySelectorAll("[data-ampliable]");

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

    // 4. Quiz de 3 preguntas
    const formQuiz = document.getElementById("form-quiz");
    const resultadoQuiz = document.getElementById("resultado-quiz");

    const respuestas = {
        p1: "a",
        p2: "b",
        p3: "a"
    };

    formQuiz.addEventListener("submit", (evento) => {
        evento.preventDefault();
        let puntos = 0;

        for (const pregunta in respuestas) {
            const marcada = formQuiz.querySelector(`input[name="${pregunta}"]:checked`);
            if (marcada && marcada.value === respuestas[pregunta]) {
                puntos++;
            }
        }

        resultadoQuiz.textContent = `Has acertado ${puntos} de 3 preguntas.`;
    });

});
