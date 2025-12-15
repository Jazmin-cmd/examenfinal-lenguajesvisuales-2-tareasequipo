export default function ListaTareas({
  tareas,
  removeTarea,
  setTareaEdit  ,
  filtroEstado,
  filtroResponsable
}) {
  const tareasFiltradas = tareas.filter(t =>
    (filtroEstado === "Todos" || t.estado === filtroEstado) &&
    (filtroResponsable === "Todos" || t.responsable === filtroResponsable)
  );

  const coloresEstado = {
    Pendiente: "bg-red-100 text-red-800",
    "En Progreso": "bg-yellow-100 text-yellow-800",
    Completada: "bg-green-100 text-green-800"
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">📋 Lista de Tareas</h2>

      {/* VALIDACIÓN: no hay tareas */}
      {tareasFiltradas.length === 0 ? (
        <div className="text-center py-10 text-gray-600 italic bg-white/60 rounded-xl border border-dashed">
          No se encuentran tareas para el filtro seleccionado.
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {tareasFiltradas.map(t => (
            <li
              key={t.id}
              className="flex justify-between items-center p-4 rounded-xl shadow-lg"
              style={{
                background: "linear-gradient(135deg, #f0f0f0, #e0e0ff)"
              }}
            >
              <div>
                <p
                  className={`inline-block px-2 py-1 rounded text-sm ${coloresEstado[t.estado]}`}
                >
                  {t.estado}
                </p>
                <span className="ml-2 font-semibold">{t.titulo}</span>
                <span className="ml-2 text-gray-600">
                  ({t.responsable})
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  className="bg-purple-500 text-white px-3 py-1 rounded hover:bg-purple-600 transition"
                  onClick={() => setTareaEdit(t)}
                >
                  Editar
                </button>
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                  onClick={() => removeTarea(t.id)}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
