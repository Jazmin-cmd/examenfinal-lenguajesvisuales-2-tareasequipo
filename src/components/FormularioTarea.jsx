import { useState, useEffect } from 'react';
import { FaTasks, FaUser, FaSpinner } from 'react-icons/fa';
import Swal from 'sweetalert2';

export default function FormularioTarea({ onAdd, onEdit, tareaEdit, closeModal }) {
  const [titulo, setTitulo] = useState('');
  const [estado, setEstado] = useState('Pendiente');
  const [responsable, setResponsable] = useState('');

  useEffect(() => {
    if (tareaEdit) {
      setTitulo(tareaEdit.titulo);
      setEstado(tareaEdit.estado);
      setResponsable(tareaEdit.responsable);
    } else {
      setTitulo('');
      setEstado('Pendiente');
      setResponsable('');
    }
  }, [tareaEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validaciones
    if (!titulo.trim() || !responsable.trim()) {
      return Swal.fire({
        icon: 'error',
        title: 'Campos incompletos',
        text: 'Por favor completa todos los campos',
      });
    }

    if (tareaEdit) {
      onEdit({ ...tareaEdit, titulo, estado, responsable });
      closeModal && closeModal(); // cerramos modal si existe función
    } else {
      onAdd({ id: Date.now(), titulo, estado, responsable });
      closeModal && closeModal();
    }

    // Limpiar formulario
    setTitulo('');
    setEstado('Pendiente');
    setResponsable('');
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-2xl shadow-2xl border border-purple-100">
      <h2 className="text-2xl font-bold text-purple-700 mb-4 flex items-center gap-2">
        <FaTasks /> {tareaEdit ? 'Editar Tarea' : 'Nueva Tarea'}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Título de la tarea"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400 transition duration-200"
          />
          <FaTasks className="absolute right-3 top-2.5 text-gray-400" />
        </div>

        <div className="relative">
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400 transition duration-200"
          >
            <option>Pendiente</option>
            <option>En Progreso</option>
            <option>Completada</option>
          </select>
          <FaSpinner className="absolute right-3 top-2.5 text-gray-400" />
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Responsable"
            value={responsable}
            onChange={(e) => setResponsable(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400 transition duration-200"
          />
          <FaUser className="absolute right-3 top-2.5 text-gray-400" />
        </div>

        <button
          type="submit"
          className={`px-4 py-2 rounded-xl text-white font-semibold transition-all duration-300 
          ${tareaEdit ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'}`}
        >
          {tareaEdit ? 'Guardar Cambios' : 'Agregar Tarea'}
        </button>
      </form>
    </div>
  );
}
