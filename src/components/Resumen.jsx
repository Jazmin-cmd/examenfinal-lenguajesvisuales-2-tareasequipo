export default function Resumen({ tareas }) {
  const resumen = {};

  tareas.forEach(t => {
    if (!resumen[t.responsable]) resumen[t.responsable] = 0;
    resumen[t.responsable]++;
  });

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold mb-2">Resumen por miembro</h2>
      <ul className="flex flex-col gap-1">
        {Object.entries(resumen).map(([nombre, count]) => (
          <li key={nombre} className="bg-gray-100 p-2 rounded">{nombre}: {count} tarea(s)</li>
        ))}
      </ul>
    </div>
  );
}
