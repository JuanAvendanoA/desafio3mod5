let tareas = [ // Lista inicial de tareas
  { id: 1, descripcion: "Hacer mercado", completado: false },
  { id: 2, descripcion: "Estudiar para la prueba", completado: true },
  { id: 3, descripcion: "Sacar a pasear a Tobby", completado: false }
];

const listaTareas = document.getElementById("listaTareas");
const total = document.getElementById("total");
const realizadas = document.getElementById("realizadas");
const btnAgregar = document.getElementById("btnAgregar");
const nuevaTarea = document.getElementById("nuevaTarea");

function render() { // Función para renderizar la lista de tareas
  listaTareas.innerHTML = "";

  tareas.forEach(t => { // Recorrer cada tarea y agregarla a la tabla
    listaTareas.innerHTML += `
      <tr>
        <td>${t.id}</td>
        <td class="${t.completado ? "done" : ""}">${t.descripcion}</td>
        <td><input type="checkbox" onclick="toggle(${t.id})" ${t.completado ? "checked" : ""}></td>
        <td><button onclick="borrar(${t.id})">❌</button></td>
      </tr>
    `;
  });

  total.innerText = tareas.length; // Actualizar el contador de tareas totales
  realizadas.innerText = tareas.filter(t => t.completado).length; // Actualizar el contador de tareas realizadas
}

btnAgregar.addEventListener("click", () => { // Evento para agregar una nueva tarea
  if (nuevaTarea.value.trim() === "") return;// Evitar agregar tareas vacías

  const tareaNueva = { // Crear nueva tarea
    id: tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1, // Generar nuevo ID ordenado
    descripcion: nuevaTarea.value,
    completado: false
  };

  tareas.push(tareaNueva); // Agregar la nueva tarea a la lista
  nuevaTarea.value = "";
  render();
});

function borrar(id) { // Función para borrar una tarea
  tareas = tareas.filter(t => t.id !== id);
  render();
}

function toggle(id) { // Función para alternar el estado de una tarea
  const tarea = tareas.find(t => t.id === id);
  tarea.completado = !tarea.completado;
  render();
}

render();
