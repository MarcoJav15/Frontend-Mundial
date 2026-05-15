const API = "https://backend-mundial.onrender.com";


const btnPreview =
  document.getElementById("btnPreview");

const btnGuardar =
  document.getElementById("btnGuardar");

const contenedorGrupos =
  document.getElementById("contenedorGrupos");

const historial =
  document.getElementById("historial");

const mensaje =
  document.getElementById("mensaje");


let previewGenerado = false;


// =====================================
// GENERAR PREVIEW
// =====================================

btnPreview.addEventListener("click", async () => {

  try {

    const cantidadGrupos = Number(
      document.getElementById("cantidadGrupos").value
    );


    const respuesta = await fetch(
      `${API}/sorteos/preview`,
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          cantidadGrupos
        })

      }
    );


    const resultado =
      await respuesta.json();


    if (!respuesta.ok) {

      throw new Error(resultado.mensaje);

    }


    mensaje.textContent =
      resultado.mensaje;

    mensaje.className = "success";


    mostrarGrupos(resultado.data);


    previewGenerado = true;

    btnGuardar.disabled = false;

  } catch (error) {

    mensaje.textContent =
      error.message;

    mensaje.className = "error";

  }

});


// =====================================
// GUARDAR SORTEO
// =====================================

btnGuardar.addEventListener("click", async () => {

  try {

    const cantidadGrupos = Number(
      document.getElementById("cantidadGrupos").value
    );


    const respuesta = await fetch(
      `${API}/sorteos/generar`,
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          cantidadGrupos
        })

      }
    );


    const resultado =
      await respuesta.json();


    if (!respuesta.ok) {

      throw new Error(resultado.mensaje);

    }


    mensaje.textContent =
      "Sorteo guardado correctamente";

    mensaje.className = "success";


    mostrarGrupos(
      resultado.data.grupos
    );


    obtenerHistorial();


    btnGuardar.disabled = true;

    previewGenerado = false;

  } catch (error) {

    mensaje.textContent =
      error.message;

    mensaje.className = "error";

  }

});


// =====================================
// MOSTRAR GRUPOS
// =====================================

function mostrarGrupos(grupos) {

  contenedorGrupos.innerHTML = "";

  grupos.forEach((grupo) => {

    let equiposHTML = "";

    grupo.equipos.forEach((equipo) => {

      equiposHTML += `
        <li>${equipo}</li>
      `;

    });


    contenedorGrupos.innerHTML += `

      <div class="grupo-card">

        <h3>${grupo.grupo}</h3>

        <ul>
          ${equiposHTML}
        </ul>

      </div>

    `;

  });

}


// =====================================
// OBTENER HISTORIAL
// =====================================

async function obtenerHistorial() {

  try {

    const respuesta = await fetch(
      `${API}/sorteos`
    );

    const resultado =
      await respuesta.json();

    historial.innerHTML = "";


    const agrupados = {};


    resultado.data.forEach((item) => {

      if (!agrupados[item.distribucion_id]) {

        agrupados[item.distribucion_id] = [];

      }

      agrupados[item.distribucion_id].push(item);

    });


    for (const id in agrupados) {

      const items = agrupados[id];

      let contenido = "";


      items.forEach((item) => {

        contenido += `
          <p>
            <strong>${item.grupo}</strong>:
            ${item.equipo}
          </p>
        `;

      });


      historial.innerHTML += `

        <div class="historial-item">

          <h4>
            Sorteo #${id}
          </h4>

          ${contenido}

        </div>

      `;

    }

  } catch (error) {

    console.error(error);

  }

}


// =====================================
// INICIO
// =====================================

obtenerHistorial();