const API = "https://backend-mundial.onrender.com";

const tablaGrupos =
  document.getElementById("tablaGrupos");

const formGrupo =
  document.getElementById("formGrupo");

const mensaje =
  document.getElementById("mensaje");


let editando = false;

let grupoEditandoId = null;


// =====================================
// OBTENER GRUPOS
// =====================================

async function obtenerGrupos() {

  try {

    const respuesta =
      await fetch(`${API}/grupos`);

    const resultado =
      await respuesta.json();

    tablaGrupos.innerHTML = "";

    resultado.data.forEach((grupo) => {

      tablaGrupos.innerHTML += `

        <tr>

          <td>${grupo.nombre}</td>

          <td>${grupo.descripcion}</td>

          <td class="acciones">

            <button
              class="btn-editar"
              onclick="editarGrupo(${grupo.id})"
            >
              Editar
            </button>

            <button
              class="btn-eliminar"
              onclick="eliminarGrupo(${grupo.id})"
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
// CREAR / ACTUALIZAR
// =====================================

formGrupo.addEventListener("submit", async (e) => {

  e.preventDefault();

  const grupo = {

    nombre:
      document.getElementById("nombre").value,

    descripcion:
      document.getElementById("descripcion").value

  };

  try {

    const url = editando
      ? `${API}/grupos/${grupoEditandoId}`
      : `${API}/grupos`;

    const metodo = editando
      ? "PUT"
      : "POST";

    const respuesta = await fetch(url, {

      method: metodo,

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(grupo)

    });

    const resultado =
      await respuesta.json();

    if (!respuesta.ok) {

      throw new Error(resultado.mensaje);

    }

    mensaje.textContent =
      resultado.mensaje;

    mensaje.className = "success";

    formGrupo.reset();

    editando = false;

    grupoEditandoId = null;

    document.querySelector(".btn").textContent =
      "Guardar Grupo";

    obtenerGrupos();

  } catch (error) {

    mensaje.textContent =
      error.message;

    mensaje.className = "error";

  }

});


// =====================================
// ELIMINAR
// =====================================

async function eliminarGrupo(id) {

  const confirmar = confirm(
    "¿Deseas eliminar este grupo?"
  );

  if (!confirmar) return;

  try {

    const respuesta = await fetch(
      `${API}/grupos/${id}`,
      {
        method: "DELETE"
      }
    );

    const resultado =
      await respuesta.json();

    if (!respuesta.ok) {

      throw new Error(resultado.mensaje);

    }

    obtenerGrupos();

  } catch (error) {

    alert(error.message);

  }

}


// =====================================
// EDITAR
// =====================================

async function editarGrupo(id) {

  try {

    const respuesta = await fetch(
      `${API}/grupos/${id}`
    );

    const resultado =
      await respuesta.json();

    const grupo = resultado.data;

    document.getElementById("nombre").value =
      grupo.nombre;

    document.getElementById("descripcion").value =
      grupo.descripcion;

    editando = true;

    grupoEditandoId = id;

    document.querySelector(".btn").textContent =
      "Actualizar Grupo";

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

obtenerGrupos();