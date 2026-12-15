var idEditando = null;

var parametros = new URLSearchParams(window.location.search);
var idURL = parametros.get("id");

if (idURL != null) {
    cargarParaEditar(idURL);
}

async function cargarParaEditar(id) {
    try {
        // Hace una petición a la API 
        var respuesta = await fetch("/api/actividades/" + id);
        var registro = await respuesta.json();

        if (respuesta.ok == false) {
            alert(registro.error);
            window.location.href = "index.html";
            return;
        }

        // Guardamos el id: 
        idEditando = registro.id;
        // Mostrar Estado solamente al modificar
        document.getElementById("grupoEstado").style.display = "block";

        // Rellenamos cada campo con lo que viene de la base de datos
        document.getElementById("nombres").value = registro.nombre;
        document.getElementById("materia").value = registro.materia;

        // Los radio buttons: marcamos el que coincida con el tamaño guardado
        var opciones = document.getElementsByName("estado");
        for (var i = 0; i < opciones.length; i++) {
            if (opciones[i].value == registro.estado) {
                opciones[i].checked = true;
            }
        }

        var opciones = document.getElementsByName("prioridad");
        for (var i = 0; i < opciones.length; i++) {
            if (opciones[i].value == registro.prioridad) {
                opciones[i].checked = true;
            }
        }

        // Cambiamos los textos para que se note que estamos modificando
        document.getElementById("subtitulo").textContent = "Modificar actividad #" + registro.id;
        document.getElementById("btnEnviar").textContent = "Guardar cambios";

    } catch (error) {
        alert("No se pudo conectar con el servidor");
    }
}

// Lee el formulario y valida
// Devuelve un objeto con los datos
function leerFormulario() {
    var nombre = document.getElementById("nombres").value;
    var materia = document.getElementById("materia").value;
    var estado = "Pendiente";
    var prioridad = "";

    var opcionesEstado = document.getElementsByName("estado");
    for (var i = 0; i < opcionesEstado.length; i++) {
        if (opcionesEstado[i].checked) {
            estado = opcionesEstado[i].value; // Toma automáticamente el valor del HTML
        }
    }

    var opcionesPrioridad = document.getElementsByName("prioridad");
    for (var i = 0; i < opcionesPrioridad.length; i++) {
        if (opcionesPrioridad[i].checked) {
            prioridad = opcionesPrioridad[i].value; // Toma automáticamente el valor del HTML
        }
    }


    nombre = nombre.trim();
    materia = materia.trim();

    if (nombre == "") {
        alert("Escribe Nonbre ");
        return null;
    }
    if (materia == "") {
        alert("Escribe la materia");
        return null;
    }
    if (estado == "") {
        alert("Selecciona un Estado");
        return null;
    }
    if (prioridad == "") {
        alert("Selecciona una prioridad");
        return null;
    }
    

    return {
        nombre: nombre,
        materia: materia,
        estado: estado,
        prioridad: prioridad
    };
}

async function solicitarActividad() {
    var datos = leerFormulario();
    if (datos == null) {
        return;   
    }

    var url = "/api/actividades";
    var metodo = "POST";

    if (idEditando != null) {
        url = "/api/actividades/" + idEditando;
        metodo = "PUT";
    }

    try {
        var respuesta = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json" },   
            body: JSON.stringify(datos)                         
        });

        var resultado = await respuesta.json();

        if (respuesta.ok == false) {
            alert(resultado.error);   
            return;
        }

        window.location.href = "actividades.html";
        
    } catch (error) {
        alert("No se pudo conectar con el servidor");
    }
}


// Limpiar formulario
function limpiar() {
    document.getElementById("resultado").innerHTML = "";
}
