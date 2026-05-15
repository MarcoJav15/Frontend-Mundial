const API = "https://backend-mundial.onrender.com";

const tablaEquipos =
  document.getElementById("tablaEquipos");

const formEquipo =
  document.getElementById("formEquipo");

const mensaje =
  document.getElementById("mensaje");


let editando = false;

let equipoEditandoId = null;


// =====================================
// OBTENER EQUIPOS
// =====================================

async function obtenerEquipos() {

  try {

    const respuesta =
      await fetch(`${API}/equipos`);

    const resultado =
      await respuesta.json();

    tablaEquipos.innerHTML = "";

    resultado.data.forEach((equipo) => {

      tablaEquipos.innerHTML += `
      
        <tr>

          <td>${equipo.nombre_pais}</td>

          <td>${equipo.codigo_fifa}</td>

          <td>${equipo.director_tecnico}</td>

          <td>${equipo.ranking_fifa}</td>

          <td>${equipo.jugadores_inscritos}</td>

          <td class="acciones">

            <button
              class="btn-editar"
              onclick="editarEquipo(${equipo.id})"
            >
              Editar
            </button>

            <button
              class="btn-eliminar"
              onclick="eliminarEquipo(${equipo.id})"
            >
              Eliminar
            </button>

          </td>

        </tr>
      
      `;

    });

  } catch (error) {

    console.error(error);

  }

}


// =====================================
// CREAR / ACTUALIZAR EQUIPO
// =====================================

formEquipo.addEventListener("submit", async (e) => {

  e.preventDefault();

  const nuevoEquipo = {

    nombre_pais:
      document.getElementById("pais").value,

    codigo_fifa:
      document
        .getElementById("codigo_fifa")
        .value
        .toUpperCase(),

    director_tecnico:
      document.getElementById("director_tecnico").value,

    ranking_fifa:
      Number(
        document.getElementById("ranking_fifa").value
      ),

    jugadores_inscritos:
      Number(
        document.getElementById("jugadores").value
      )

  };

  try {

    const url = editando
      ? `${API}/equipos/${equipoEditandoId}`
      : `${API}/equipos`;

    const metodo = editando
      ? "PUT"
      : "POST";

    const respuesta = await fetch(url, {

      method: metodo,

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(nuevoEquipo)

    });

    const resultado =
      await respuesta.json();

    if (!respuesta.ok) {

      throw new Error(resultado.mensaje);

    }

    mensaje.textContent =
      resultado.mensaje;

    mensaje.className = "success";

    formEquipo.reset();

    editando = false;

    equipoEditandoId = null;

    document.querySelector(".btn").textContent =
      "Guardar Equipo";

    obtenerEquipos();

  } catch (error) {

    mensaje.textContent =
      error.message;

    mensaje.className = "error";
  }

});


// =====================================
// ELIMINAR EQUIPO
// =====================================

async function eliminarEquipo(id) {

  const confirmar = confirm(
    "¿Deseas eliminar este equipo?"
  );

  if (!confirmar) return;

  try {

    const respuesta = await fetch(
      `${API}/equipos/${id}`,
      {
        method: "DELETE"
      }
    );

    const resultado =
      await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(resultado.mensaje);
    }

    obtenerEquipos();

  } catch (error) {

    alert(error.message);

  }

}


// =====================================
// EDITAR EQUIPO
// =====================================

async function editarEquipo(id) {

  try {

    const respuesta = await fetch(
      `${API}/equipos/${id}`
    );

    const resultado =
      await respuesta.json();

    const equipo = resultado.data;

    document.getElementById("pais").value =
      equipo.nombre_pais;

    document.getElementById("codigo_fifa").value =
      equipo.codigo_fifa;

    document.getElementById("director_tecnico").value =
      equipo.director_tecnico;

    document.getElementById("ranking_fifa").value =
      equipo.ranking_fifa;

    document.getElementById("jugadores").value =
      equipo.jugadores_inscritos;

    editando = true;

    equipoEditandoId = id;

    document.querySelector(".btn").textContent =
      "Actualizar Equipo";

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  } catch (error) {

    console.error(error);

  }

}


// =====================================
// INICIO
// =====================================

obtenerEquipos();