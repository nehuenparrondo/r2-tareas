# R2 · Mapa del código activo

[Empezar por la explicación sencilla](LEER-EL-CODIGO.md). Este índice ayuda a ubicar piezas; no hace falta leerlo de principio a fin. Las líneas corresponden a esta revisión y pueden desplazarse si se edita el archivo.

## src

### [src/App.tsx](../src/App.tsx)

Mapa de rutas del gestor y proveedor compartido de tareas. Cambiar de página no debería crear una lista distinta; todas las pantallas consumen el mismo contexto.

**Se conecta con:** [src/context/TaskContext/TaskProvider.tsx](../src/context/TaskContext/TaskProvider.tsx), [src/components/Layout/Layout.tsx](../src/components/Layout/Layout.tsx), [src/pages/CreateTaskPage/CreateTaskPage.tsx](../src/pages/CreateTaskPage/CreateTaskPage.tsx), [src/pages/HomePage/HomePage.tsx](../src/pages/HomePage/HomePage.tsx), [src/pages/NotFoundPage/NotFoundPage.tsx](../src/pages/NotFoundPage/NotFoundPage.tsx), [src/pages/TaskDetailPage/TaskDetailPage.tsx](../src/pages/TaskDetailPage/TaskDetailPage.tsx), [src/pages/EditTaskPage/EditTaskPage.tsx](../src/pages/EditTaskPage/EditTaskPage.tsx).

**Funciones para buscar:**

- [`App` · línea 16](../src/App.tsx#L16)

### [src/components/DeleteTaskButton/DeleteTaskButton.tsx](../src/components/DeleteTaskButton/DeleteTaskButton.tsx)

Confirmación reutilizable para una acción destructiva. Abrir el diálogo no borra: el callback se ejecuta al confirmar y las reglas de negocio permanecen en el proveedor.

**Se conecta con:** [src/components/DeleteTaskButton/DeleteTaskButton.css](../src/components/DeleteTaskButton/DeleteTaskButton.css).

**Funciones para buscar:**

- [`DeleteTaskButton` · línea 21](../src/components/DeleteTaskButton/DeleteTaskButton.tsx#L21)
- [`closeDialog` · línea 42](../src/components/DeleteTaskButton/DeleteTaskButton.tsx#L42)
- [`confirmDelete` · línea 47](../src/components/DeleteTaskButton/DeleteTaskButton.tsx#L47)

### [src/components/Header/Header.tsx](../src/components/Header/Header.tsx)

Componente reutilizable Header. Sus props conectan contenido y acciones con el componente que lo usa; para seguir el dato, buscar sus importaciones y los callbacks recibidos en lugar de suponer que guarda directamente en una base.

**Se conecta con:** [src/components/ThemeButton/ThemeButton.tsx](../src/components/ThemeButton/ThemeButton.tsx), [src/components/Header/Header.css](../src/components/Header/Header.css).

**Funciones para buscar:**

- [`Header` · línea 11](../src/components/Header/Header.tsx#L11)

### [src/components/Layout/Layout.tsx](../src/components/Layout/Layout.tsx)

Componente reutilizable Layout. Sus props conectan contenido y acciones con el componente que lo usa; para seguir el dato, buscar sus importaciones y los callbacks recibidos en lugar de suponer que guarda directamente en una base.

**Se conecta con:** [src/components/Header/Header.tsx](../src/components/Header/Header.tsx), [src/components/ScrollTopButton/ScrollTopButton.tsx](../src/components/ScrollTopButton/ScrollTopButton.tsx), [src/components/Layout/Layout.css](../src/components/Layout/Layout.css).

**Funciones para buscar:**

- [`Layout` · línea 13](../src/components/Layout/Layout.tsx#L13)

### [src/components/PageHeading/PageHeading.tsx](../src/components/PageHeading/PageHeading.tsx)

Componente reutilizable PageHeading. Sus props conectan contenido y acciones con el componente que lo usa; para seguir el dato, buscar sus importaciones y los callbacks recibidos en lugar de suponer que guarda directamente en una base.

**Se conecta con:** [src/components/PageHeading/PageHeading.css](../src/components/PageHeading/PageHeading.css).

**Funciones para buscar:**

- [`PageHeading` · línea 18](../src/components/PageHeading/PageHeading.tsx#L18)

### [src/components/ScrollTopButton/ScrollTopButton.tsx](../src/components/ScrollTopButton/ScrollTopButton.tsx)

Componente reutilizable ScrollTopButton. Sus props conectan contenido y acciones con el componente que lo usa; para seguir el dato, buscar sus importaciones y los callbacks recibidos en lugar de suponer que guarda directamente en una base.

**Se conecta con:** [src/components/ThemeButton/ThemeButton.css](../src/components/ThemeButton/ThemeButton.css), [src/components/ScrollTopButton/ScrollTopButton.css](../src/components/ScrollTopButton/ScrollTopButton.css).

**Funciones para buscar:**

- [`ScrollTopButton` · línea 11](../src/components/ScrollTopButton/ScrollTopButton.tsx#L11)
- [`updateVisibility` · línea 15](../src/components/ScrollTopButton/ScrollTopButton.tsx#L15)

### [src/components/StatusBadge/StatusBadge.tsx](../src/components/StatusBadge/StatusBadge.tsx)

Componente reutilizable StatusBadge. Sus props conectan contenido y acciones con el componente que lo usa; para seguir el dato, buscar sus importaciones y los callbacks recibidos en lugar de suponer que guarda directamente en una base.

**Se conecta con:** [src/components/StatusBadge/StatusBadge.css](../src/components/StatusBadge/StatusBadge.css), [src/types/Task.ts](../src/types/Task.ts).

**Funciones para buscar:**

- [`StatusBadge` · línea 17](../src/components/StatusBadge/StatusBadge.tsx#L17)

### [src/components/TaskCard/TaskCard.tsx](../src/components/TaskCard/TaskCard.tsx)

Resumen visual de una tarea recibido por props. Sus enlaces y callbacks usan el ID; los datos persistentes siguen perteneciendo al proveedor.

**Se conecta con:** [src/types/Task.ts](../src/types/Task.ts), [src/utils/formatDate.ts](../src/utils/formatDate.ts), [src/components/DeleteTaskButton/DeleteTaskButton.tsx](../src/components/DeleteTaskButton/DeleteTaskButton.tsx), [src/components/StatusBadge/StatusBadge.tsx](../src/components/StatusBadge/StatusBadge.tsx), [src/components/TaskCard/TaskCard.css](../src/components/TaskCard/TaskCard.css).

**Funciones para buscar:**

- [`TaskCard` · línea 20](../src/components/TaskCard/TaskCard.tsx#L20)

### [src/components/TaskDataControls/TaskDataControls.tsx](../src/components/TaskDataControls/TaskDataControls.tsx)

Respaldo manual del gestor. Descargar genera un archivo JSON independiente de localStorage; Cargar valida un archivo y pide confirmación antes de reemplazar datos existentes.

**Se conecta con:** [src/context/TaskContext/useTasks.ts](../src/context/TaskContext/useTasks.ts), [src/utils/taskBackup.ts](../src/utils/taskBackup.ts), [src/components/TaskDataControls/TaskDataControls.css](../src/components/TaskDataControls/TaskDataControls.css).

**Funciones para buscar:**

- [`TaskDataControls` · línea 17](../src/components/TaskDataControls/TaskDataControls.tsx#L17)
- [`downloadBackup` · línea 28](../src/components/TaskDataControls/TaskDataControls.tsx#L28): Toma el estado actual, construye un Blob JSON y activa un enlace de descarga. El navegador decide dónde guardar el archivo; después se libera la URL temporal.
- [`applyBackup` · línea 47](../src/components/TaskDataControls/TaskDataControls.tsx#L47): Entrega las listas validadas al proveedor de tareas y muestra el resultado. No informa éxito cuando el proveedor rechaza duplicados.
- [`loadBackup` · línea 63](../src/components/TaskDataControls/TaskDataControls.tsx#L63): Lee el archivo seleccionado y valida su contenido. Si ya existen datos, espera una confirmación antes de reemplazarlos. Captura errores para mostrarlos dentro de la página.
- [`closeDialog` · línea 87](../src/components/TaskDataControls/TaskDataControls.tsx#L87)
- [`confirmReplacement` · línea 96](../src/components/TaskDataControls/TaskDataControls.tsx#L96): Aplica el respaldo pendiente solo después de la confirmación explícita; cerrar el diálogo sin confirmar no importa datos.

### [src/components/ThemeButton/ThemeButton.tsx](../src/components/ThemeButton/ThemeButton.tsx)

Parte del sistema visual: comparte colores, tamaños o preferencia de tema según su implementación. La preferencia de apariencia es independiente de la autenticación y de los datos de las tareas.

**Se conecta con:** [src/components/ThemeButton/useTheme.ts](../src/components/ThemeButton/useTheme.ts), [src/components/ThemeButton/ThemeButton.css](../src/components/ThemeButton/ThemeButton.css).

**Funciones para buscar:**

- [`ThemeButton` · línea 10](../src/components/ThemeButton/ThemeButton.tsx#L10)

### [src/components/ThemeButton/useTheme.ts](../src/components/ThemeButton/useTheme.ts)

Parte del sistema visual: comparte colores, tamaños o preferencia de tema según su implementación. La preferencia de apariencia es independiente de la autenticación y de los datos de las tareas.

**Funciones para buscar:**

- [`obtenerTemaInicial` · línea 11](../src/components/ThemeButton/useTheme.ts#L11)
- [`useTema` · línea 16](../src/components/ThemeButton/useTheme.ts#L16)

### [src/context/TaskContext/taskContextDefinition.ts](../src/context/TaskContext/taskContextDefinition.ts)

Define el contrato del contexto: qué datos y operaciones pueden consumir las pantallas. Crear el contexto no carga datos; el valor real lo aporta TaskProvider.

**Se conecta con:** [src/types/Task.ts](../src/types/Task.ts).

Este archivo define composición, datos, configuración, tipos o reexportaciones. Seguir sus importaciones o buscar dónde se utiliza para ver el efecto en la aplicación.

### [src/context/TaskContext/TaskProvider.tsx](../src/context/TaskContext/TaskProvider.tsx)

Es el centro del gestor de tareas: comparte el estado entre páginas y concentra todas las escrituras en localStorage. La pantalla solicita una operación; este proveedor decide si se permite y guarda la lista completa.

**Se conecta con:** [src/types/Task.ts](../src/types/Task.ts), [src/utils/normalizeTitle.ts](../src/utils/normalizeTitle.ts), [src/context/TaskContext/taskContextDefinition.ts](../src/context/TaskContext/taskContextDefinition.ts).

**Funciones para buscar:**

- [`getDefaultDueDate` · línea 16](../src/context/TaskContext/TaskProvider.tsx#L16)
- [`loadTasks` · línea 27](../src/context/TaskContext/TaskProvider.tsx#L27): Lee la clave lista-de-tareas del navegador. JSON.parse reconstruye los objetos; si falta el dato o no se puede interpretar, devuelve una lista vacía. No consulta un servidor.
- [`loadQuickTasks` · línea 50](../src/context/TaskContext/TaskProvider.tsx#L50): Recupera los atajos del almacenamiento del navegador. Son plantillas para crear tareas: no son una segunda lista de tareas activas.
- [`TaskProvider` · línea 72](../src/context/TaskContext/TaskProvider.tsx#L72): Envuelve las pantallas y es dueño del estado compartido. useState(loadTasks) lee el almacenamiento al iniciar; las referencias permiten validar también dos envíos consecutivos antes del próximo render.
- [`saveTasks` · línea 85](../src/context/TaskContext/TaskProvider.tsx#L85): Recibe la lista completa ya modificada. La convierte a texto JSON para localStorage, actualiza la referencia inmediata y llama a setTasks para volver a dibujar la pantalla. Guardar no descarga un archivo.
- [`saveQuickTasks` · línea 95](../src/context/TaskContext/TaskProvider.tsx#L95): Conserva las plantillas en una clave distinta de las tareas y sincroniza su referencia y estado de React. No cambia las tareas creadas anteriormente.
- [`addTask` · línea 106](../src/context/TaskContext/TaskProvider.tsx#L106): Recibe título, descripción y fecha de entrega. Rechaza títulos vacíos, largos o repetidos; agrega ID, fecha de creación y estado pendiente. Devuelve la tarea creada, o null si no se pudo crear.
- [`updateTaskStatus` · línea 132](../src/context/TaskContext/TaskProvider.tsx#L132): Recibe un ID y el nuevo estado. Recorre la lista sin modificar los otros elementos y usa el mismo guardado central que el alta.
- [`updateTask` · línea 142](../src/context/TaskContext/TaskProvider.tsx#L142): Busca una tarea por ID y valida el nuevo título contra el resto. No permite editar una completada. Guarda la lista modificada y devuelve si aceptó el cambio.
- [`addQuickTask` · línea 163](../src/context/TaskContext/TaskProvider.tsx#L163): Transforma una tarea sin fecha en una plantilla reutilizable. Rechaza plantillas con el mismo título; devuelve si pudo agregarla.
- [`removeQuickTask` · línea 186](../src/context/TaskContext/TaskProvider.tsx#L186): Quita únicamente la plantilla indicada. Las tareas que ya se crearon a partir de ella siguen existiendo.
- [`deleteTask` · línea 194](../src/context/TaskContext/TaskProvider.tsx#L194): Filtra la lista por ID, pero elimina solo si esa tarea está completada. La regla se aplica aquí aunque otro componente intente saltarse el botón.
- [`clearCompletedTasks` · línea 203](../src/context/TaskContext/TaskProvider.tsx#L203): Guarda una nueva lista que conserva solo las tareas no completadas; no borra las plantillas de atajos.
- [`replaceTaskData` · línea 212](../src/context/TaskContext/TaskProvider.tsx#L212): Recibe tareas y plantillas importadas, ya interpretadas por el lector de respaldos. Rechaza títulos repetidos y reemplaza almacenamiento, referencias y estado; no combina con la lista anterior.

### [src/context/TaskContext/useTasks.ts](../src/context/TaskContext/useTasks.ts)

Es la puerta de entrada al contexto de tareas. Evita pasar toda la lista por props entre páginas y detecta si falta el proveedor.

**Se conecta con:** [src/context/TaskContext/taskContextDefinition.ts](../src/context/TaskContext/taskContextDefinition.ts).

**Funciones para buscar:**

- [`useTasks` · línea 14](../src/context/TaskContext/useTasks.ts#L14): Entrega a cada pantalla las tareas y operaciones del contexto compartido. Falla si se llama fuera de TaskProvider, porque allí no existiría una lista común.

### [src/main.tsx](../src/main.tsx)

Punto de entrada del navegador: monta React sobre el elemento raíz del HTML e instala los proveedores/navegación declarados. No es un servidor Node.js ni una conexión a la base.

**Se conecta con:** [src/App.tsx](../src/App.tsx), [src/index.css](../src/index.css).

Este archivo define composición, datos, configuración, tipos o reexportaciones. Seguir sus importaciones o buscar dónde se utiliza para ver el efecto en la aplicación.

### [src/pages/CreateTaskPage/CreateTaskPage.tsx](../src/pages/CreateTaskPage/CreateTaskPage.tsx)

Formulario de alta y atajos. Conserva borradores locales de los campos y delega la creación real a addTask del contexto; luego navega al detalle de la tarea creada.

**Se conecta con:** [src/components/DeleteTaskButton/DeleteTaskButton.tsx](../src/components/DeleteTaskButton/DeleteTaskButton.tsx), [src/components/PageHeading/PageHeading.tsx](../src/components/PageHeading/PageHeading.tsx), [src/components/StatusBadge/StatusBadge.tsx](../src/components/StatusBadge/StatusBadge.tsx), [src/context/TaskContext/useTasks.ts](../src/context/TaskContext/useTasks.ts), [src/types/Task.ts](../src/types/Task.ts), [src/utils/formatDate.ts](../src/utils/formatDate.ts), [src/utils/normalizeTitle.ts](../src/utils/normalizeTitle.ts), [src/components/Button/Button.css](../src/components/Button/Button.css), [src/pages/CreateTaskPage/CreateTaskPage.css](../src/pages/CreateTaskPage/CreateTaskPage.css).

**Funciones para buscar:**

- [`CreateTaskPage` · línea 19](../src/pages/CreateTaskPage/CreateTaskPage.tsx#L19)
- [`handleSubmit` · línea 58](../src/pages/CreateTaskPage/CreateTaskPage.tsx#L58)
- [`createQuickTask` · línea 70](../src/pages/CreateTaskPage/CreateTaskPage.tsx#L70)

### [src/pages/EditTaskPage/EditTaskPage.tsx](../src/pages/EditTaskPage/EditTaskPage.tsx)

Editor de una tarea existente. El ID de la ruta permite encontrarla; el formulario no crea otra tarea ni debe modificar una que ya esté completada.

**Se conecta con:** [src/components/PageHeading/PageHeading.tsx](../src/components/PageHeading/PageHeading.tsx), [src/context/TaskContext/useTasks.ts](../src/context/TaskContext/useTasks.ts), [src/utils/normalizeTitle.ts](../src/utils/normalizeTitle.ts), [src/components/Button/Button.css](../src/components/Button/Button.css), [src/pages/CreateTaskPage/CreateTaskPage.css](../src/pages/CreateTaskPage/CreateTaskPage.css).

**Funciones para buscar:**

- [`EditTaskPage` · línea 14](../src/pages/EditTaskPage/EditTaskPage.tsx#L14)
- [`handleSubmit` · línea 38](../src/pages/EditTaskPage/EditTaskPage.tsx#L38)

### [src/pages/HomePage/HomePage.tsx](../src/pages/HomePage/HomePage.tsx)

Pantalla HomePage. Coordina presentación y eventos; seguir los servicios, hooks o contexto importados para encontrar dónde se comprueban y guardan los datos.

**Se conecta con:** [src/components/PageHeading/PageHeading.tsx](../src/components/PageHeading/PageHeading.tsx), [src/components/TaskCard/TaskCard.tsx](../src/components/TaskCard/TaskCard.tsx), [src/components/DeleteTaskButton/DeleteTaskButton.tsx](../src/components/DeleteTaskButton/DeleteTaskButton.tsx), [src/context/TaskContext/useTasks.ts](../src/context/TaskContext/useTasks.ts), [src/types/Task.ts](../src/types/Task.ts), [src/components/StatusBadge/StatusBadge.tsx](../src/components/StatusBadge/StatusBadge.tsx), [src/components/TaskDataControls/TaskDataControls.tsx](../src/components/TaskDataControls/TaskDataControls.tsx), [src/utils/formatDate.ts](../src/utils/formatDate.ts), [src/components/Button/Button.css](../src/components/Button/Button.css), [src/pages/HomePage/HomePage.css](../src/pages/HomePage/HomePage.css).

**Funciones para buscar:**

- [`HomePage` · línea 20](../src/pages/HomePage/HomePage.tsx#L20)
- [`scrollToTask` · línea 62](../src/pages/HomePage/HomePage.tsx#L62)
- [`renderTasks` · línea 81](../src/pages/HomePage/HomePage.tsx#L81)

### [src/pages/NotFoundPage/NotFoundPage.tsx](../src/pages/NotFoundPage/NotFoundPage.tsx)

Pantalla NotFoundPage. Coordina presentación y eventos; seguir los servicios, hooks o contexto importados para encontrar dónde se comprueban y guardan los datos.

**Se conecta con:** [src/components/Button/Button.css](../src/components/Button/Button.css), [src/pages/TaskDetailPage/TaskDetailPage.css](../src/pages/TaskDetailPage/TaskDetailPage.css).

**Funciones para buscar:**

- [`NotFoundPage` · línea 12](../src/pages/NotFoundPage/NotFoundPage.tsx#L12)

### [src/pages/TaskDetailPage/TaskDetailPage.tsx](../src/pages/TaskDetailPage/TaskDetailPage.tsx)

Consulta la tarea cuyo ID aparece en la dirección y muestra sus datos y acciones. Si no existe, no inventa una tarea: presenta el estado correspondiente.

**Se conecta con:** [src/components/DeleteTaskButton/DeleteTaskButton.tsx](../src/components/DeleteTaskButton/DeleteTaskButton.tsx), [src/components/PageHeading/PageHeading.tsx](../src/components/PageHeading/PageHeading.tsx), [src/components/StatusBadge/StatusBadge.tsx](../src/components/StatusBadge/StatusBadge.tsx), [src/context/TaskContext/useTasks.ts](../src/context/TaskContext/useTasks.ts), [src/utils/formatDate.ts](../src/utils/formatDate.ts), [src/utils/normalizeTitle.ts](../src/utils/normalizeTitle.ts), [src/types/Task.ts](../src/types/Task.ts), [src/components/Button/Button.css](../src/components/Button/Button.css), [src/pages/TaskDetailPage/TaskDetailPage.css](../src/pages/TaskDetailPage/TaskDetailPage.css).

**Funciones para buscar:**

- [`TaskDetailPage` · línea 17](../src/pages/TaskDetailPage/TaskDetailPage.tsx#L17)

### [src/types/Task.ts](../src/types/Task.ts)

Contrato TypeScript de los datos que comparten los módulos. Describe campos y tipos para comprobar el código, pero no crea tablas ni valida por sí solo un JSON recibido en ejecución.

Este archivo define composición, datos, configuración, tipos o reexportaciones. Seguir sus importaciones o buscar dónde se utiliza para ver el efecto en la aplicación.

### [src/utils/formatDate.ts](../src/utils/formatDate.ts)

Funciones puras de fechas para las pantallas de tareas. Separan la representación legible del dato guardado y el cálculo de vencimiento.

**Funciones para buscar:**

- [`formatDate` · línea 7](../src/utils/formatDate.ts#L7)
- [`formatShortDate` · línea 14](../src/utils/formatDate.ts#L14)
- [`formatDueDate` · línea 23](../src/utils/formatDate.ts#L23)
- [`isDueDateOverdue` · línea 30](../src/utils/formatDate.ts#L30)

### [src/utils/normalizeTitle.ts](../src/utils/normalizeTitle.ts)

Reglas compartidas para comparar títulos. Se usan en alta, edición, atajos e importación para evitar que cada pantalla tenga una definición distinta de tarea repetida.

**Funciones para buscar:**

- [`normalizeTitle` · línea 12](../src/utils/normalizeTitle.ts#L12): Crea una forma comparable del título, ignorando diferencias de mayúsculas, acentos y espacios repetidos. Sirve para detectar duplicados, no para cambiar el texto que ve la persona.
- [`hasUniqueTitles` · línea 26](../src/utils/normalizeTitle.ts#L26): Compara la cantidad de títulos normalizados distintos con la cantidad de elementos. Devuelve false si dos entradas representan el mismo título.

### [src/utils/taskBackup.ts](../src/utils/taskBackup.ts)

Contrato del archivo de respaldo: define formato y versión y valida los datos importados. Un JSON bien formado todavía puede ser inválido para el gestor si le faltan campos o contiene duplicados.

**Se conecta con:** [src/types/Task.ts](../src/types/Task.ts), [src/utils/normalizeTitle.ts](../src/utils/normalizeTitle.ts).

**Funciones para buscar:**

- [`isRecord` · línea 22](../src/utils/taskBackup.ts#L22)
- [`isNonEmptyText` · línea 26](../src/utils/taskBackup.ts#L26)
- [`isValidDateTime` · línea 30](../src/utils/taskBackup.ts#L30)
- [`isValidDueDate` · línea 34](../src/utils/taskBackup.ts#L34)
- [`isTask` · línea 45](../src/utils/taskBackup.ts#L45)
- [`isQuickTask` · línea 57](../src/utils/taskBackup.ts#L57)
- [`hasUniqueIds` · línea 65](../src/utils/taskBackup.ts#L65)
- [`createTaskBackup` · línea 73](../src/utils/taskBackup.ts#L73): Arma el objeto de respaldo con formato, versión, fecha y ambas listas. Todavía no crea una descarga ni escribe en el disco.
- [`parseTaskBackup` · línea 88](../src/utils/taskBackup.ts#L88): Recibe el texto de un archivo elegido por la persona. Interpreta JSON y valida formato, campos, fechas, estados, IDs y títulos antes de permitir reemplazar los datos actuales. Lanza un error si no sirve.

