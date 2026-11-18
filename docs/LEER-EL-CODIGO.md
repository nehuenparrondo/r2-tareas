# Consigna 2 · Entender el gestor de tareas

## El recorrido más importante

Formulario → función del contexto → lista actualizada → localStorage → pantalla nueva.

1. src/main.tsx monta React y BrowserRouter.
2. src/App.tsx envuelve las rutas con TaskProvider: las páginas comparten una misma lista.
3. CreateTaskPage captura los campos en estado y llama a addTask al enviar.
4. TaskProvider valida y guarda; después el formulario navega al ID recién creado.

## Crear no es lo mismo que guardar

En src/context/TaskContext/TaskProvider.tsx, addTask recibe los campos del formulario. Comprueba título, longitud y duplicados; genera crypto.randomUUID(), createdAt y estado pending. Devuelve la tarea o null si no pudo crearla.

Después saveTasks recibe la lista anterior más la tarea nueva. localStorage.setItem guarda JSON.stringify(updatedTasks) bajo lista-de-tareas. tasksRef.current actualiza la referencia inmediata y setTasks actualiza lo que ven los componentes. Sin setTasks, escribir almacenamiento por sí solo no vuelve a dibujar React.

loadTasks lee esa misma clave al iniciar. JSON.parse transforma el texto en objetos; si no hay datos o no se pueden leer, la aplicación comienza vacía. useState(loadTasks) pasa la función para cargar al inicio en lugar de ejecutarla en cada render.

## ¿Dónde vive cada cosa?

| Dato | Dónde vive | Cuándo cambia |
| --- | --- | --- |
| Borrador de título/descripción | Estado de CreateTaskPage o EditTaskPage | Al escribir; todavía no es una tarea guardada. |
| Lista de tareas visible | Estado de TaskProvider | Al crear, editar, cambiar estado, borrar o importar. |
| Copia que sobrevive a recargar | localStorage, clave lista-de-tareas | Cuando las operaciones centrales guardan la lista. |
| Plantillas de atajos | Estado y clave tareas-rapidas | Al agregar/quitar un atajo; no son tareas activas. |
| Archivo descargado | Carpeta elegida por el navegador | Solo al pulsar Descargar. |

No hay Node, MySQL ni login en R2. localStorage es una API incorporada al navegador: no requiere instalar ni conectar un servidor. Cambiar host/puerto, navegador o dispositivo puede mostrar un almacenamiento diferente. Borrar datos del sitio puede eliminar la copia local; el respaldo JSON permite recuperarla.

## Rutas y componentes

App.tsx conecta las rutas con listado, creación, detalle, edición y pantalla inexistente. useTasks devuelve el valor del contexto. TaskCard recibe una tarea por props y sus enlaces identifican el detalle mediante el ID; el número de posición de la tarjeta no es la identidad de la tarea.

Al editar se vuelve a validar el título contra las otras tareas. Las completadas no se editan y solo las completadas se borran. normalizeTitle centraliza la comparación ignorando mayúsculas, acentos y espacios repetidos. Quitar la advertencia del formulario no desactiva la regla del proveedor.

## Descargar y cargar JSON

TaskDataControls.downloadBackup construye un respaldo con format, version, exportedAt, tasks y quickTasks; crea un Blob y solicita su descarga. No abre ni modifica un archivo del código fuente. parseTaskBackup verifica estructura, fechas, estados, IDs y títulos. Si ya hay tareas se pide confirmación antes de reemplazarlas: importar no significa combinar dos listas.

## Cómo seguir un problema

- No se crea: revisar handleSubmit, el retorno de addTask y la comparación de títulos.
- Desaparece al recargar: revisar loadTasks/saveTasks y comprobar que se abrió el mismo origen.
- Se muestra pero no está en el archivo: el archivo es una foto del momento de descargar; hay que descargar otro respaldo.
- La URL cambia sin recargar la página completa: es la navegación SPA de React Router.

Para ejecutar: npm ci y npm run dev. Para revisar: npm run build y npm run lint. No existe una suite de tests propia. El mapa complementario muestra archivos y funciones con enlaces al código real.

## Encontrar una función en el editor

En el archivo de código, los bloques de comentario explican responsabilidades, entradas/salidas y efectos importantes. Buscar el nombre con Ctrl+F permite encontrar la función; después usar Buscar referencias para ver quién la llama. El mapa siguiente incluye enlaces a los archivos reales y a las líneas vigentes al documentar.

[Mapa de archivos y funciones](MAPA-ARCHIVOS-Y-FUNCIONES.md).

Documentación en español del código activo. No se cambiaron instrucciones ejecutables, dependencias, secretos ni datos. Los respaldos con fechas, node_modules, compilaciones y archivos privados no son el código activo documentado. Los resultados de comprobación se registran por separado y no certifican servicios externos ni requisitos pendientes.
