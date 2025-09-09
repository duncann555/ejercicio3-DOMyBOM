const tareaInput = document.getElementById("tareaInput");
const agregarBtn = document.getElementById("agregarBtn");
const listaTareas = document.getElementById("listaTareas");

function agregarTarea() {
  const tareaTexto = tareaInput.value.trim();

  if (tareaTexto === "") {
    alert("Por favor, ingresa una tarea válida.");
    return;
  }

  const li = document.createElement("li");
  li.className =
    "list-group-item d-flex justify-content-between align-items-center";

  li.textContent = tareaTexto;

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.className = "btn btn-danger btn-sm ms-2";

  btnEliminar.addEventListener("click", () => {
    listaTareas.removeChild(li);
  });

  li.appendChild(btnEliminar);

  listaTareas.appendChild(li);

  tareaInput.value = "";
  tareaInput.focus();
}

agregarBtn.addEventListener("click", agregarTarea);

tareaInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    agregarTarea();
  }
});
