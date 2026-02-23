const API_URL = '/api/libros';

async function cargarLibros() {
  const res = await fetch(API_URL);
  const libros = await res.json();
  renderLibros(libros);
}

function renderLibros(libros) {
  const lista = document.getElementById("listaLibros");
  lista.innerHTML = "";

  libros.forEach(libro => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span><b>${libro.titulo}</b> - ${libro.autor}</span>
      <div>
        <button onclick="editarLibro(${libro.id})">✏️ Editar</button>
        <button onclick="eliminarLibro(${libro.id})">🗑️ Eliminar</button>
      </div>
    `;
    lista.appendChild(li);
  });
}

async function agregarLibro() {
  const titulo = document.getElementById("titulo").value.trim();
  const autor = document.getElementById("autor").value.trim();

  if (!titulo || !autor) {
    alert("Por favor ingresa título y autor.");
    return;
  }

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo, autor })
  });

  document.getElementById("titulo").value = "";
  document.getElementById("autor").value = "";
  cargarLibros();
}

async function editarLibro(id) {
  const nuevoTitulo = prompt("Nuevo título:");
  const nuevoAutor = prompt("Nuevo autor:");

  if (nuevoTitulo && nuevoAutor) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo: nuevoTitulo, autor: nuevoAutor })
    });
    cargarLibros();
  }
}

async function eliminarLibro(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  cargarLibros();
}

// Inicializar
cargarLibros();
