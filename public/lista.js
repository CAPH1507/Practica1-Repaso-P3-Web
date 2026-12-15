// Función auxiliar fuera para evitar redeclararla en cada iteración
function agregarLinea(contenedor, etiqueta, valor) {
    const parrafo = document.createElement("p");

    const nombre = document.createElement("span");
    nombre.className = "etiqueta";
    nombre.textContent = etiqueta + ":";

    const dato = document.createElement("span");
    dato.textContent = valor || "No especificado";

    parrafo.appendChild(nombre);
    parrafo.appendChild(dato);
    contenedor.appendChild(parrafo);
}

async function cargarRegistro() {
    const contenedor = document.getElementById("contenedorActividades");
    const mensaje = document.getElementById("mensaje");

    contenedor.innerHTML = "";
    mensaje.textContent = "";

    try {
        const respuesta = await fetch("/api/actividades");
        const actividades = await respuesta.json();

        if (!respuesta.ok) {
            mensaje.textContent = actividades.error || "Ocurrió un error al cargar las actividades.";
            return;
        }

        if (actividades.length === 0) {
            mensaje.textContent = "Todavía no hay actividades registradas.";
            return;
        }

        actividades.forEach(function (actividad) {
            const tarjeta = document.createElement("article");
            tarjeta.className = "tarjeta-actividad";

            const encabezado = document.createElement("div");
            encabezado.className = "tarjeta-encabezado";

            agregarLinea(encabezado, "Actividad", "#" + actividad.id);
            tarjeta.appendChild(encabezado);

            const detalles = document.createElement("div");
            detalles.className = "seccion-actividad";

            agregarLinea(detalles, "Nombre", actividad.nombre);
            agregarLinea(detalles, "Materia", actividad.materia);
            agregarLinea(detalles, "Estado", actividad.estado);
            agregarLinea(detalles, "Prioridad", actividad.prioridad);

            tarjeta.appendChild(detalles);

            const acciones = document.createElement("div");
            acciones.className = "acciones-tarjeta";

            const modificar = document.createElement("a");
            modificar.textContent = "Modificar";
            modificar.className = "boton-modificar";
            modificar.href = "index.html?id=" + actividad.id;

            const eliminar = document.createElement("button");
            eliminar.textContent = "Eliminar";
            eliminar.className = "boton-eliminar";

            eliminar.onclick = function () {
                eliminarActividad(actividad.id);
            };

            acciones.appendChild(modificar);
            acciones.appendChild(eliminar);

            tarjeta.appendChild(acciones);
            contenedor.appendChild(tarjeta);
        });

    } catch (error) {
        console.error("Error al cargar actividades:", error);
        mensaje.textContent = "No se pudieron cargar las actividades.";
    }
}

async function eliminarActividad(id) {
    if (!confirm("¿Deseas eliminar la actividad #" + id + "?")) {
        return;
    }

    try {
        const respuesta = await fetch("/api/actividades/" + id, {
            method: "DELETE"
        });

        // Intentamos parsear el JSON de forma segura
        let resultado = {};
        try {
            resultado = await respuesta.json();
        } catch (e) {
            // Si el servidor no devuelve JSON (ej. un texto plano o vacío en 204 No Content)
        }

        if (!respuesta.ok) {
            alert(resultado.error || "No se pudo eliminar la actividad.");
            return;
        }

        // Recargamos el registro para actualizar la vista
        cargarRegistro();

    } catch (error) {
        console.error(error);
        alert("No se pudo conectar con el servidor.");
    }
}

cargarRegistro();