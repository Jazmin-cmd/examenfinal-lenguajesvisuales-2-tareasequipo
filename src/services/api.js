/*export const getProductos = async () => {
  const res = await fetch('/src/data/productos.json');
  return res.json();
};*/
/*export const getTareas = async () => {
  const res = await fetch('/src/data/tareas.json');
  return res.json();
};*/
const API_URL = "http://localhost:3000/tareas";

export async function getTareas() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function createTarea(tarea) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tarea),
  });
  return res.json();
}

export async function updateTarea(tarea) {
  const res = await fetch(`${API_URL}/${tarea.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tarea),
  });
  return res.json();
}

export async function deleteTarea(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
}



