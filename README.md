# 📋 Gestión de Tareas de Equipo

![React](https://img.shields.io/badge/React-17.0.2-blue?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.3.2-teal?logo=tailwind-css&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4.3.0-orange?logo=chart.js&logoColor=white)
![JSON Server](https://img.shields.io/badge/JSONServer-0.17.3-yellow?logo=json&logoColor=black)

Una aplicación web moderna para gestionar tareas de equipo de manera eficiente y visual.  
Permite asignar responsables, filtrar tareas y analizar el progreso mediante gráficos interactivos.

---

## ✨ Características principales

- ✅ **CRUD completo**: Crear, editar, eliminar y visualizar tareas.  
- 👥 **Asignación de responsables**: Cada tarea puede ser asignada a un miembro del equipo.  
- 🔍 **Filtros dinámicos**: Por estado (`Pendiente`, `En Progreso`, `Completada`) o por responsable.  
- 📊 **Resumen visual**: Gráfico interactivo que muestra el estado de las tareas.  
- 💬 **Modales elegantes**: Formularios para agregar o editar tareas sin salir de la vista.  
- 🎨 **Estilos modernos**: Tailwind CSS para diseño limpio y responsivo.  

---

## 🚀 Instalación y ejecución

### 1️⃣ Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo
```
### 2️⃣ Instalar dependencias
```bash
npm install
```
### 3️⃣ Configurar JSON Server
```bash
{
  "tareas": []
}

Iniciar JSON SERVER
npx json-server --watch db.json --port 3001

Ejecutar Aplicación

npm start


```
### 📝 Uso de la aplicación

- ➕ Haz clic en "Nueva Tarea" para agregar tareas.
- ✏️ Edita o elimina tareas desde la lista.
- 🔄 Usa los filtros para ver tareas por estado o responsable.
- 📈 Visualiza el gráfico de tareas para analizar el progreso del equipo.

### 🎨 Personalización y mejoras

Modifica los colores y gradientes del gráfico en src/components/GraficoTareas.jsx.
Agrega validaciones en los formularios para mayor control de datos.
Se puede usar localStorage para persistencia sin JSON Server.
Considera agregar gráficos adicionales (barras, líneas) o estadísticas avanzadas.

### Proyecto con fines academicos. 
### Autor: Jazmín Zorrilla

### ✅ Cambios clave:  
- Separé claramente los pasos de **JSON Server** y **React** para que sea más fácil de seguir.  
- Corregí el bloque de JSON para que se vea como código válido.  
- Quité las instrucciones mezcladas de ejecución dentro de un mismo bloque.  