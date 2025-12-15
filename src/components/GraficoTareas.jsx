// src/components/GraficoTareas.jsx
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function GraficoTareas({ tareas }) {
  const estados = ['Pendiente', 'En Progreso', 'Completada'];
  const conteo = estados.map(e => tareas.filter(t => t.estado === e).length);

  const data = {
    labels: estados,
    datasets: [
      {
        label: 'Tareas',
        data: conteo,
        borderColor: '#7f9cf5',        // morado pastel
        backgroundColor: 'rgba(127, 156, 245, 0.1)', // área sutil debajo de la línea
        tension: 0.5,                  // curvas suaves
        borderWidth: 2,
        pointRadius: 3,                // puntos delicados
        pointBackgroundColor: '#7f9cf5',
        pointBorderColor: '#ffffff',   // borde blanco para que destaque sobre fondo
        fill: true                     // área bajo la curva
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top', labels: { boxWidth: 12, padding: 10, color: '#4b5563' } },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(0,0,0,0.7)',
        titleColor: '#fff',
        bodyColor: '#fff'
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#6b7280' }
      },
      y: {
        beginAtZero: true,
        grid: { color: '#e5e7eb', borderDash: [4, 4] },
        ticks: { stepSize: 1, color: '#6b7280' }
      }
    }
  };

  return (
    <div className="w-full h-64 mx-auto">
      <Line data={data} options={options} />
    </div>
  );
}
