const cardsContainer = document.getElementById("cardsContainer");

const detailImage = document.getElementById("detailImage");
const detailName = document.getElementById("detailName");
const detailParty = document.getElementById("detailParty");
const detailInfo = document.getElementById("detailInfo");

const strengthsList = document.getElementById("strengthsList");
const weaknessesList = document.getElementById("weaknessesList");

const searchInput = document.getElementById("searchInput");

let candidatos = [];

/* CARGAR JSON */

fetch("data/candidatos.json")
  .then((response) => response.json())
  .then((data) => {
    candidatos = data;

    mostrarCandidatos(candidatos);
  });

/* MOSTRAR CARDS */

function mostrarCandidatos(lista) {
  cardsContainer.innerHTML = "";

  lista.forEach((candidato) => {
    cardsContainer.innerHTML += `

            <div class="card">

                <img src="${candidato.imagen}" alt="">

                <div class="card-content">

                    <h3>${candidato.nombre}</h3>

                    <p>${candidato.partido}</p>

                    <button onclick="mostrarDetalle(${candidato.id})">
                        Ver información
                    </button>

                </div>

            </div>

        `;
  });
}

/* MOSTRAR DETALLE */

function mostrarDetalle(id) {
  const candidato = candidatos.find((c) => c.id === id);

  detailImage.src = candidato.imagen;

  detailName.textContent = candidato.nombre;

  detailParty.textContent = candidato.partido;

  detailInfo.textContent = candidato.info;

  /* FORTALEZAS */

  strengthsList.innerHTML = "";

  candidato.fortalezas.forEach((fortaleza) => {
    strengthsList.innerHTML += `
            <li>${fortaleza}</li>
        `;
  });

  /* DEBILIDADES */

  weaknessesList.innerHTML = "";

  candidato.debilidades.forEach((debilidad) => {
    weaknessesList.innerHTML += `
            <li>${debilidad}</li>
        `;
  });
}

/* BUSCADOR */

searchInput.addEventListener("input", () => {
  const texto = searchInput.value.toLowerCase();

  const filtrados = candidatos.filter((candidato) =>
    candidato.nombre.toLowerCase().includes(texto),
  );

  mostrarCandidatos(filtrados);
});
