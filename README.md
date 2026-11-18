# NODO R2 · Tu espacio de tareas

## Entender el código paso a paso

- [Guía sencilla de funcionamiento](docs/LEER-EL-CODIGO.md): recorrido de los datos, guardado, pantallas y operaciones.
- [Mapa de archivos y funciones](docs/MAPA-ARCHIVOS-Y-FUNCIONES.md): enlaces al código y conexiones entre módulos.

Los comentarios dentro de los archivos explican las decisiones y efectos importantes en español. La documentación distingue ejecución normal, demo y límites pendientes; no contiene claves privadas.

Gestor de tareas con React, TypeScript, React Router y Vite. El frontend utiliza la misma paleta grafito y lima de R1-main, con tema oscuro inicial, variante clara y diseño responsive.

## Ejecutar

Abrí una terminal dentro de esta carpeta:

```powershell
npm install
npm run dev -- --host 127.0.0.1 --port 5192 --strictPort
```

Dirección local: http://127.0.0.1:5192/

## Compilar y revisar

```powershell
npm run build
npm run lint
```

Para revisar la compilación de producción:

```powershell
npm run preview -- --host 127.0.0.1 --port 5292 --strictPort
```

## Pantallas y funciones

- Tablero con pendientes, en proceso y completadas.
- Indicadores derivados del estado actual, incluida la cantidad de tareas vencidas.
- Panel de próximas entregas con acceso a la tarjeta relacionada.
- Creación, edición y detalle de tareas.
- Descripción y fecha opcionales.
- Atajos para tareas sin fecha.
- Exportación e importación de respaldos JSON.
- Diálogos de confirmación y páginas de dirección/tarea inexistente.

Los títulos deben ser únicos, incluso entre tareas completadas. Se comparan ignorando mayúsculas, acentos y espacios repetidos. La protección se aplica al formulario, a la edición, a los atajos, a los respaldos y al guardado central, incluidos envíos consecutivos.

Las tareas completadas no pueden editarse y sólo las completadas pueden eliminarse. Un atajo no puede crearse a partir de una tarea con fecha de entrega.

## Diseño y accesibilidad

La paleta coincide con R1: fondo #101310, superficies #191d19, texto #f1f4ed y acento #c2ed78. Los componentes comparten bordes, botones, foco visible y estados semánticos.

En escritorio se separan tablero y entregas. En tablet y móvil las áreas se apilan. Formularios, metadatos y acciones se reorganizan según el espacio disponible. Se incluyen enlace para saltar al contenido, mensajes accesibles, diálogos nativos y soporte CSS para movimiento reducido.

El tema elegido se recuerda. Cada navegación abre la nueva pantalla desde arriba.

## Verificación del rediseño

- Instalación de dependencias correcta.
- Compilación y ESLint correctos.
- 34 comprobaciones específicas de tareas, duplicados, fechas, persistencia, eliminación y respaldos.
- 24 comprobaciones responsive: seis pantallas en anchos de 320, 390, 768 y 1280 píxeles, sin desbordamientos horizontales ni títulos principales duplicados.
- Pruebas funcionales en navegador: crear, editar, cambiar estado, fechas, atajos, duplicados, exportar, restaurar, diálogos y temas.
- Carga, creación y persistencia comprobadas también sobre la compilación de producción.

El proyecto no incluye un comando test. Las comprobaciones específicas se ejecutaron por separado, usando los módulos reales y almacenamiento simulado, sin agregar dependencias.

## Estructura y datos

La aplicación activa está en src. src180826 es una copia histórica conservada y excluida del análisis de ESLint. dist contiene la compilación generada.

Los datos se guardan en el navegador. No hay backend ni datos de demostración incorporados al código. El formato de respaldo y las claves existentes de almacenamiento se conservan. No se borran ni fusionan automáticamente tareas antiguas.

Los comentarios relevantes están escritos en español.
