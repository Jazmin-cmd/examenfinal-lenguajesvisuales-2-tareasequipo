import fondo from './assets/fondoparareact.png';
import { useEffect, useState } from 'react';
import ListaTareas from './components/ListaTareas';
import FormularioTarea from './components/FormularioTarea';
import Resumen from './components/Resumen';
import Modal from './components/Modal';
import Swal from 'sweetalert2';
import GraficoTareas from './components/GraficoTareas';
import {getTareas,createTarea,updateTarea,deleteTarea} from './services/api';

function App() {
  const [tareas, setTareas] = useState([]);
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [filtroResponsable, setFiltroResponsable] = useState("Todos");
  const [tareaEdit, setTareaEdit] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);

  useEffect(() => {
    getTareas().then(setTareas);
  }, []);

  const addTarea = async (tarea) => {
    const nueva = await createTarea(tarea);

    setTareas([...tareas, nueva]);

    Swal.fire({
      icon: 'success',
      title: 'Tarea agregada',
      timer: 1500,
      showConfirmButton: false
    });

    setShowFormModal(false);
  };


  const editTarea = async (tarea) => {
    const actualizada = await updateTarea(tarea);

    setTareas(tareas.map(t =>
      t.id === actualizada.id ? actualizada : t
    ));

    setIsModalOpen(false);
    setTareaEdit(null);

    Swal.fire({
      icon: 'success',
      title: 'Tarea editada correctamente',
      timer: 1500,
      showConfirmButton: false
    });
  };


  const removeTarea = (id) => {
    const tarea = tareas.find(t => t.id === id);

    Swal.fire({
      title: '¿Estás seguro?',
      text: `Deseas eliminar la tarea "${tarea.titulo}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then(async (result) => {
      if (result.isConfirmed) {
        await deleteTarea(id); // 🔥 backend

        setTareas(tareas.filter(t => t.id !== id));

        Swal.fire({
          icon: 'success',
          title: 'Eliminada',
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  };


  useEffect(() => {
    if (tareaEdit) setIsModalOpen(true);
  }, [tareaEdit]);

  const responsables = ["Todos", ...new Set(tareas.map(t => t.responsable))];
  const estados = ["Todos", "Pendiente", "En Progreso", "Completada"];

  return (
    <div className="relative min-h-screen">
      <div
        className="absolute inset-0 bg-cover bg-center z-0 filter blur-sm"
        style={{ backgroundImage: `url(${fondo})` }}
      ></div>

      <div className="relative z-10 p-6 max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-purple-800 drop-shadow-lg"></h1>
          <button
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow-lg transition transform hover:scale-105"
            onClick={() => setShowFormModal(true)}
          >
            Nueva Tarea
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Lista de tareas */}
          <div className="md:col-span-3 bg-gradient-to-tr from-green-50 to-teal-50 rounded-3xl shadow-2xl p-6 border border-green-200">
            <ListaTareas
              tareas={tareas}
              removeTarea={removeTarea}
              setTareaEdit={setTareaEdit}
              filtroEstado={filtroEstado}
              filtroResponsable={filtroResponsable}
            />
          </div>

          {/* Filtros */}
          <div className="bg-gradient-to-tr from-pink-50 to-yellow-50 rounded-2xl shadow-xl p-6 border border-pink-200">
            <h2 className="text-lg font-semibold mb-4 text-pink-700">🔍 Filtros</h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                <select
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                  value={filtroEstado}
                  onChange={(e) => setFiltroEstado(e.target.value)}
                >
                  {estados.map(e => <option key={e}>{e}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Responsable</label>
                <select
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                  value={filtroResponsable}
                  onChange={(e) => setFiltroResponsable(e.target.value)}
                >
                  {responsables.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Resumen por miembro */}
          <div className="bg-gradient-to-tr from-yellow-50 to-orange-50 rounded-3xl shadow-2xl p-6 border border-yellow-200">
            <h2 className="text-xl font-bold mb-4 text-yellow-700">Resumen por Miembro</h2>
            <Resumen tareas={tareas} />
          </div>

          {/* Gráfico de tareas */}
          <div className="bg-gradient-to-tr from-purple-50 to-blue-50 rounded-3xl shadow-2xl p-6 border border-purple-200">
            <GraficoTareas tareas={tareas} />
          </div>
        </div>

      </div>

      {/* Modal para nueva tarea */}
      <Modal isOpen={showFormModal} onClose={() => setShowFormModal(false)}>
        <h2 className="text-2xl font-bold mb-4 text-purple-700"></h2>
        <FormularioTarea onAdd={addTarea} />
      </Modal>

      {/* Modal para editar */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 className="text-2xl font-bold mb-4 text-purple-700"></h2>
        <FormularioTarea onEdit={editTarea} tareaEdit={tareaEdit} />
      </Modal>
    </div>
  );
}

export default App;
