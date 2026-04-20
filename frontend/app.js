const URL = "http://localhost:3000/api/productos";

// CREAR
async function crear() {
  const data = {
    nombre: document.getElementById("nombre").value,
    precio: Number(document.getElementById("precio").value),
    stock: Number(document.getElementById("stock").value),
    categoria: Number(document.getElementById("categoria").value)
  };

  await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  listar();
}

// LISTAR
async function listar() {
  const res = await fetch(URL);
  const json = await res.json();
  mostrar(json.data);
}

// BUSCAR
async function buscar() {
  const texto = document.getElementById("buscar").value;

  if (!texto) return listar();

  const res = await fetch(`${URL}?nombre=${texto}`);
  const json = await res.json();

  mostrar(json.data);
}

// ELIMINAR
async function eliminar(id) {
  await fetch(`${URL}/${id}`, {
    method: "DELETE"
  });

  listar();
}

// MOSTRAR
function mostrar(productos) {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  productos.forEach(p => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${p.nombre} - S/ ${p.precio}
      <button onclick="eliminar('${p._id}')">Eliminar</button>
    `;

    lista.appendChild(li);
  });
}