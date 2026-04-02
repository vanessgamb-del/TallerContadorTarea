let botonAgregar = document.getElementById("agregar-btn");
let inputTarea = document.getElementById("nueva-tarea");
let listaTareas = document.getElementById("lista-tareas");
let totalSpan = document.getElementById("total");
let completadasSpan = document.getElementById("completadas");
let selectCategoria = document.getElementById("selectCategoria");

let total = 0;
let completadas = 0;

botonAgregar.addEventListener("click", function() {
    let textoTarea = inputTarea.value.trim();
    let categoria = selectCategoria.value;

    if (textoTarea === "" || categoria === "") {
        alert("Por favor escribe una tarea y selecciona una categoría");
        return;
    }

    let nuevaTarea = document.createElement("li");
    nuevaTarea.classList.add("tarea");
    nuevaTarea.innerHTML = `
        <span>${textoTarea}</span>
        <span class="categoria">(${categoria})</span>
    `;

    nuevaTarea.addEventListener("click", function() {
        if (nuevaTarea.classList.contains("completada")) {
            nuevaTarea.classList.remove("completada");
            completadas--;
        } else {
            nuevaTarea.classList.add("completada");
            completadas++;
        }
        completadasSpan.textContent = completadas;
    });

    listaTareas.appendChild(nuevaTarea);
    total++;
    totalSpan.textContent = total;

    inputTarea.value = "";
    selectCategoria.value = "";
});